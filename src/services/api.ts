/**
 * Typed fetch client for the Kyro API.
 *
 * The client is built against the wire contract in `packages/types` and the
 * endpoint catalogue in `packages/contracts`:
 *
 * - Every request carries an `X-Request-Id` correlation header so a client
 *   report can be matched to a server log line.
 * - Every response is an envelope: `{ data, meta: { requestId } }` on
 *   success, `{ error: { code, message, requestId } }` on failure. The
 *   client never returns a bare payload.
 * - Failures are mapped to `ApiError` with a machine-readable `kind`, so
 *   screens can distinguish "no network" from "the server answered with an
 *   error" instead of string-matching messages.
 * - Retries happen only for idempotent GETs, at most twice, with
 *   exponential back-off — and only for network failures and 5xx responses.
 *   A 4xx means the request itself was wrong; retrying it would be pointless
 *   at best and harmful (rate-limit burn) at worst.
 *
 * The transport (`fetch`) and the clock (`sleep`) are injected so tests run
 * against a mocked transport instead of a live server; the API is not
 * assumed to be running while this code is built or tested.
 */
import type { ErrorCode, ErrorEnvelope, HealthResponse, SuccessEnvelope } from '@kyro/types';

/** Base URL of the API. Read at build time from the public Expo variable. */
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

/** Header name the API uses for request correlation (see API logging). */
export const REQUEST_ID_HEADER = 'X-Request-Id';

/** How many times a retriable GET is attempted after the first failure. */
export const MAX_GET_RETRIES = 2;

/** Delay before the first retry; doubles on each subsequent retry. */
export const RETRY_BASE_DELAY_MS = 150;

export type ApiErrorKind = 'network' | 'http' | 'envelope';

/**
 * The single error type the client throws. `kind` decides the handling:
 * `network` → the request never reached the server (offline, DNS, timeout);
 * `http` → the server answered with a non-2xx status; `envelope` → the
 * server answered 2xx but the body was not a valid success envelope.
 */
export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly code?: ErrorCode;
  readonly requestId?: string;

  constructor(
    kind: ApiErrorKind,
    message: string,
    options: { status?: number; code?: ErrorCode; requestId?: string } = {},
  ) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = options.status;
    this.code = options.code;
    this.requestId = options.requestId;
  }
}

/**
 * Correlation IDs are UUID v4 strings. They are generated with
 * `Math.random` rather than `crypto.randomUUID` because Hermes (the React
 * Native runtime) does not guarantee `crypto.randomUUID` across the
 * supported versions. That is acceptable here: a correlation ID is not a
 * secret and needs uniqueness, not cryptographic randomness.
 */
export function createRequestId(): string {
  const hex = (length: number): string => {
    let out = '';
    for (let i = 0; i < length; i += 1) {
      out += Math.floor(Math.random() * 16).toString(16);
    }
    return out;
  };
  // 8-4-4-4-12, with the version nibble fixed to 4.
  return `${hex(8)}-${hex(4)}-4${hex(3)}-${hex(4)}-${hex(12)}`;
}

export type FetchImpl = (input: string, init?: RequestInit) => Promise<Response>;

export interface ApiClientOptions {
  /** API origin, e.g. `http://localhost:3000`. Defaults to `API_BASE_URL`. */
  baseUrl?: string;
  /** Transport. Defaults to the global `fetch`. Tests inject a mock. */
  fetchImpl?: FetchImpl;
  /** Clock used between retries. Defaults to a real `setTimeout` wait. */
  sleep?: (ms: number) => Promise<void>;
  /** Retries after the first attempt for retriable GETs. Defaults to 2. */
  maxRetries?: number;
}

export interface ApiClient {
  /**
   * Liveness probe (`GET /health`). Returns the service status; throws
   * `ApiError` when the API is unreachable or answers unexpectedly.
   */
  getHealth: () => Promise<HealthResponse>;
  /**
   * Typed GET for any envelope endpoint. `path` is relative to the base
   * URL, e.g. `/api/v1`. Kept generic so M1 endpoints need no client
   * rewrite — only a typed wrapper like `getHealth` on top.
   */
  get: <T>(path: string) => Promise<T>;
}

function defaultSleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isErrorEnvelope(value: unknown): value is ErrorEnvelope {
  if (!isRecord(value) || !isRecord(value.error)) {
    return false;
  }
  const error = value.error;
  return typeof error.code === 'string' && typeof error.message === 'string';
}

function parseSuccessEnvelope<T>(body: unknown, requestId: string): T {
  if (
    !isRecord(body) ||
    !('data' in body) ||
    !isRecord(body.meta) ||
    typeof body.meta.requestId !== 'string'
  ) {
    throw new ApiError(
      'envelope',
      'The API answered successfully, but the response was not a valid envelope.',
      { requestId },
    );
  }
  return body.data as T;
}

export function createApiClient(options: ApiClientOptions = {}): ApiClient {
  const baseUrl = (options.baseUrl ?? API_BASE_URL).replace(/\/+$/, '');
  const fetchImpl: FetchImpl = options.fetchImpl ?? fetch;
  const sleep = options.sleep ?? defaultSleep;
  const maxRetries = options.maxRetries ?? MAX_GET_RETRIES;

  async function request<T>(path: string): Promise<T> {
    const requestId = createRequestId();
    let lastError: ApiError | null = null;

    // Attempt 0 is the original request; attempts 1..maxRetries are retries.
    for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
      if (attempt > 0) {
        // Exponential back-off: 150ms, then 300ms.
        await sleep(RETRY_BASE_DELAY_MS * 2 ** (attempt - 1));
      }

      let response: Response;
      try {
        response = await fetchImpl(`${baseUrl}${path}`, {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            [REQUEST_ID_HEADER]: requestId,
          },
        });
      } catch {
        // The request never reached the server (offline, DNS, refused).
        // The transport error itself is intentionally not surfaced: its
        // message varies by platform and leaks nothing useful to a screen.
        lastError = new ApiError(
          'network',
          'Could not reach the Kyro API. Check your connection and try again.',
          { requestId },
        );
        // Network failures on a GET are safe to retry; keep the original
        // error attached so the final throw explains the last failure.
        if (attempt < maxRetries) {
          continue;
        }
        throw lastError;
      }

      if (!response.ok) {
        const status = response.status;
        const retryable = status >= 500;
        if (!retryable) {
          throw await httpErrorFromResponse(response, requestId, status);
        }
        lastError = await httpErrorFromResponse(response, requestId, status);
        if (attempt < maxRetries) {
          continue;
        }
        throw lastError;
      }

      let body: unknown;
      try {
        body = await response.json();
      } catch {
        throw new ApiError(
          'envelope',
          'The API answered successfully, but the response was not valid JSON.',
          { requestId },
        );
      }
      return parseSuccessEnvelope<T>(body, requestId);
    }

    // Unreachable: the loop either returns or throws on every path. Kept
    // as a guard so a future refactor cannot silently return undefined.
    throw (
      lastError ??
      new ApiError('network', 'The request failed for an unknown reason.', {
        requestId,
      })
    );
  }

  return {
    getHealth: () => request<HealthResponse>('/health'),
    get: <T>(path: string) => request<T>(path),
  };
}

/**
 * Build the `ApiError` for a non-2xx response. When the body is a valid
 * error envelope the server's code and message are preserved; otherwise the
 * status code is the only reliable fact and the message says so.
 */
async function httpErrorFromResponse(
  response: Response,
  requestId: string,
  status: number,
): Promise<ApiError> {
  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  if (isErrorEnvelope(body)) {
    return new ApiError('http', body.error.message, {
      status,
      code: body.error.code,
      requestId: body.error.requestId ?? requestId,
    });
  }
  return new ApiError('http', `The API answered with status ${status}.`, {
    status,
    requestId,
  });
}

/**
 * Shared client for the app. Screens import this instead of constructing
 * their own, so the base URL and correlation behaviour stay identical
 * everywhere. Tests construct their own client with a mocked transport.
 */
export const api = createApiClient();

/** Re-exported for callers that need the envelope shape (e.g. tests). */
export type { SuccessEnvelope };
