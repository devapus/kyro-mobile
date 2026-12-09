/**
 * Session store — placeholder for the authenticated session.
 *
 * M0 has no auth screens and no session: there is no user, no token, and no
 * fake "demo user" anywhere in the app. This store exists only so the shape
 * of the session state is settled before M1, when registration/login land
 * and `setSession`/`clearSession` arrive with it. Until then the only legal
 * state is `signed-out`, and any code that needs "the current user" must
 * treat the answer as "there is none".
 *
 * When M1 lands, tokens go in Expo SecureStore — never AsyncStorage, never
 * hardcoded, never logged (implementation plan §6.3).
 */
import { create } from 'zustand';

/** The session is either absent (M0: always) or present (M1 onwards). */
export type SessionStatus = 'signed-out' | 'signed-in';

interface SessionState {
  status: SessionStatus;
}

export const useSessionStore = create<SessionState>()(() => ({
  status: 'signed-out',
}));
