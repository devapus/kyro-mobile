/**
 * Jest setup for the Kyro mobile app.
 *
 * Only global environment flags live here. Module mocks do NOT live here:
 * `jest.mock` calls in a setup file do not intercept imports performed at
 * module scope by test files — verified empirically (the `expo-router` and
 * `react-native-reanimated` mocks declared here had no effect, while the
 * identical mocks declared at the top of the test file that needs them do).
 * Any test file that imports the root layout or a navigator must therefore
 * declare its own mocks; see `src/__tests__/root.test.tsx`.
 */

// React Native Testing Library renders with React's `act()` environment;
// without this flag React logs (and in strict setups throws) act warnings
// for every state update performed outside an explicit `act()` call.
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
