/**
 * `useApiHealth` — the liveness probe as server state.
 *
 * Wraps the client's `getHealth()` in a TanStack Query query so the Home
 * tab gets loading / error / success states for free instead of managing
 * fetch state by hand. The query key is the resource (`['health']`), per
 * the state rules in the implementation plan §6.3.
 */
import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';

export function useApiHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: () => api.getHealth(),
  });
}
