/**
 * App providers — the composition root for cross-cutting state.
 *
 * Every provider the app needs is mounted here, once, so screens never
 * assemble their own provider stack and a missing provider shows up in the
 * root smoke test instead of on a single screen in production.
 *
 * - `QueryClientProvider` owns all server state (TanStack Query). One
 *   client per mount, created lazily with `useState`, so tests that render
 *   the providers get an isolated cache instead of sharing one across
 *   tests.
 * - `ThemeProvider` resolves the design-token palette and paints the root
 *   background.
 *
 * Auth/session state is deliberately not a provider: M0 has no session, and
 * the session store is read directly where it is needed from M1 onwards.
 */
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { ThemeProvider } from '../theme/ThemeProvider';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // M0 default: a failed health check retries once on its own
            // (the API client already retries GETs), then surfaces the
            // error state instead of spinning forever.
            retry: 1,
            // Scaffold data is cheap to refetch and never shown as stale
            // content in M0; keep the window short.
            staleTime: 30_000,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>{children}</ThemeProvider>
    </QueryClientProvider>
  );
}
