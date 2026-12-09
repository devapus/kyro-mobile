/**
 * API client tests — run against a mocked `fetch`, never a live server.
 *
 * What is covered here is the contract, not the network: the correlation
 * header is sent, the envelope is parsed, failures map to typed errors, and
 * only retriable GET failures are retried (at most twice, with exponential
 * back-off). A test that needed the real API would be an integration test,
 * not a unit test, and would fail whenever the API is down.
 */
import { ApiError, REQUEST_ID_HEADER, createApiClient, createRequestId } from '../api';
import type { FetchImpl } from '../api';

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function successEnvelope<T>(data: T) {
  return { data, meta: { requestId: 'server-request-id' } };
}

function errorEnvelope(code: string, message: string) {
  return { error: { code, message, requestId: 'server-request-id' } };
}

const HEALTH_DATA = {
  status: 'ok',
  service: 'kyro-api',
  version: '0.1.0',
  uptimeSeconds: 42,
};

describe('createRequestId', () => {
  it('returns a UUID v4 string', () => {
    expect(createRequestId()).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[0-9a-f]{4}-[0-9a-f]{12}$/,
    );
  });

  it('returns a different value on each call', () => {
    expect(createRequestId()).not.toBe(createRequestId());
  });
});

describe('createApiClient', () => {
  it('getHealth returns the parsed data and sends the correlation header', async () => {
    const fetchImpl: FetchImpl = jest
      .fn()
      .mockResolvedValue(jsonResponse(200, successEnvelope(HEALTH_DATA)));
    const client = createApiClient({ baseUrl: 'http://localhost:3000', fetchImpl });

    const health = await client.getHealth();

    expect(health).toEqual(HEALTH_DATA);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = (fetchImpl as jest.Mock).mock.calls[0] as [string, RequestInit];
    expect(url).toBe('http://localhost:3000/health');
    expect(init.method).toBe('GET');
    const headers = init.headers as Record<string, string>;
    expect(headers[REQUEST_ID_HEADER]).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[0-9a-f]{4}-[0-9a-f]{12}$/,
    );
  });

  it('trims a trailing slash from the base URL', async () => {
    const fetchImpl: FetchImpl = jest
      .fn()
      .mockResolvedValue(jsonResponse(200, successEnvelope(HEALTH_DATA)));
    const client = createApiClient({ baseUrl: 'http://localhost:3000/', fetchImpl });

    await client.getHealth();

    const [url] = (fetchImpl as jest.Mock).mock.calls[0] as [string, RequestInit];
    expect(url).toBe('http://localhost:3000/health');
  });

  it('maps an error envelope to a typed http ApiError', async () => {
    const fetchImpl: FetchImpl = jest
      .fn()
      .mockResolvedValue(jsonResponse(404, errorEnvelope('NOT_FOUND', 'No such loop.')));
    const client = createApiClient({ fetchImpl, sleep: () => Promise.resolve() });

    const error = await client.getHealth().catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    const apiError = error as ApiError;
    expect(apiError.kind).toBe('http');
    expect(apiError.status).toBe(404);
    expect(apiError.code).toBe('NOT_FOUND');
    expect(apiError.message).toBe('No such loop.');
    expect(apiError.requestId).toBe('server-request-id');
    // A 4xx is a bad request, not a bad network: it must not be retried.
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it('maps a non-envelope error body to an http ApiError with the status', async () => {
    const fetchImpl: FetchImpl = jest.fn().mockResolvedValue(
      new Response('<html>proxy error</html>', {
        status: 502,
        headers: { 'Content-Type': 'text/html' },
      }),
    );
    const client = createApiClient({ fetchImpl, sleep: () => Promise.resolve() });

    const error = await client.getHealth().catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    const apiError = error as ApiError;
    expect(apiError.kind).toBe('http');
    expect(apiError.status).toBe(502);
    expect(apiError.code).toBeUndefined();
  });

  it('maps a transport failure to a network ApiError and retries twice', async () => {
    const fetchImpl: FetchImpl = jest.fn().mockRejectedValue(new TypeError('Network down'));
    const sleep = jest.fn().mockResolvedValue(undefined);
    const client = createApiClient({ fetchImpl, sleep });

    const error = await client.getHealth().catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).kind).toBe('network');
    // Original attempt + 2 retries.
    expect(fetchImpl).toHaveBeenCalledTimes(3);
    // Exponential back-off: 150ms, then 300ms.
    expect(sleep).toHaveBeenCalledTimes(2);
    expect(sleep).toHaveBeenNthCalledWith(1, 150);
    expect(sleep).toHaveBeenNthCalledWith(2, 300);
  });

  it('retries a 5xx and succeeds when the server recovers', async () => {
    const fetchImpl: FetchImpl = jest
      .fn()
      .mockResolvedValueOnce(jsonResponse(503, errorEnvelope('INTERNAL_ERROR', 'Booting.')))
      .mockResolvedValueOnce(jsonResponse(200, successEnvelope(HEALTH_DATA)));
    const client = createApiClient({ fetchImpl, sleep: () => Promise.resolve() });

    const health = await client.getHealth();

    expect(health).toEqual(HEALTH_DATA);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it('gives up after the maximum retries on a persistent 5xx', async () => {
    const fetchImpl: FetchImpl = jest
      .fn()
      .mockResolvedValue(jsonResponse(500, errorEnvelope('INTERNAL_ERROR', 'Still broken.')));
    const client = createApiClient({ fetchImpl, sleep: () => Promise.resolve() });

    const error = await client.getHealth().catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).kind).toBe('http');
    expect((error as ApiError).status).toBe(500);
    expect(fetchImpl).toHaveBeenCalledTimes(3);
  });

  it('maps a malformed success envelope to an envelope ApiError', async () => {
    const fetchImpl: FetchImpl = jest
      .fn()
      .mockResolvedValue(jsonResponse(200, { unexpected: 'shape' }));
    const client = createApiClient({ fetchImpl, sleep: () => Promise.resolve() });

    const error = await client.getHealth().catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).kind).toBe('envelope');
    // A malformed body is not a transient failure: no retry.
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it('maps a non-JSON success body to an envelope ApiError', async () => {
    const fetchImpl: FetchImpl = jest
      .fn()
      .mockResolvedValue(
        new Response('not json', { status: 200, headers: { 'Content-Type': 'text/plain' } }),
      );
    const client = createApiClient({ fetchImpl, sleep: () => Promise.resolve() });

    const error = await client.getHealth().catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).kind).toBe('envelope');
  });
});
