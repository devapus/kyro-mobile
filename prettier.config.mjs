/**
 * Prettier configuration for the Kyro mobile app.
 *
 * Re-exports the shared formatting rules (`@kyro/config/prettier`, in
 * `packages/config`) so the app can never drift from the rest of the repo
 * by editing its own copy of the settings.
 */
export { default } from '@kyro/config/prettier';
