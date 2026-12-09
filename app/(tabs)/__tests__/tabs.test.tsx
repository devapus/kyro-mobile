/**
 * Tab screen tests — every tab renders its route name and the scaffolding
 * notice, the Create tab states that nothing is enabled, and the Home tab
 * shows the real API health state.
 *
 * The API module is mocked at the module boundary (not the network), so the
 * Home tests assert on what the screen renders for each health outcome
 * without depending on the API being up.
 *
 * React Native Testing Library v14 renders and fires events
 * asynchronously: the tests await `render()` and `fireEvent`, and use the
 * queries returned by `render()`, not the imported `screen` object, whose
 * binding does not update under Jest's CommonJS transform.
 *
 * The tab navigator itself is tested here too, with `expo-router/native-tabs`
 * mocked: the real `NativeTabs` needs the native tab host, which does not
 * exist in Jest. The mock mirrors the API the layout uses — `NativeTabs`
 * renders its children through, `Trigger` renders a marker view per tab
 * (the real Trigger renders null; it only configures the navigator), and
 * `Label` renders its text — so the tests assert what the layout declares
 * (five tabs, labels, Create prominent) without depending on native code.
 */
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { ApiError, api } from '../../../src/services/api';
import { AppProviders } from '../../../src/providers/AppProviders';
import CreateScreen from '../create';
import DiscoverScreen from '../discover';
import HomeScreen from '../index';
import InboxScreen from '../inbox';
import TabLayout from '../_layout';
import YouScreen from '../you';

jest.mock('expo-router/native-tabs', () => {
  // `require` inside a `jest.mock` factory is the only way to load
  // `react-native` here: the factory runs before the test file's imports
  // are evaluated, so no top-level import is in scope yet. Local, justified
  // suppression of the no-require-imports rule (see the shared base config:
  // suppressions must be local, justified, and reviewed).
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { Text, View } = require('react-native');

  const Trigger = ({
    name,
    prominent,
    children,
  }: {
    name: string;
    prominent?: boolean;
    children?: React.ReactNode;
  }) => (
    <View testID={`tab-trigger-${name}`}>
      {prominent ? <View testID={`tab-trigger-${name}-prominent`} /> : null}
      {children}
    </View>
  );
  Trigger.Icon = () => null;
  Trigger.Label = ({ children }: { children?: React.ReactNode }) => <Text>{children}</Text>;
  Trigger.VectorIcon = () => null;

  const NativeTabs = ({ children }: { children?: React.ReactNode }) => (
    <View testID="native-tabs">{children}</View>
  );
  NativeTabs.Trigger = Trigger;

  return { __esModule: true, NativeTabs };
});

jest.mock('../../../src/services/api', () => ({
  ...jest.requireActual('../../../src/services/api'),
  api: { getHealth: jest.fn() },
}));

const mockedGetHealth = api.getHealth as jest.Mock;

const HEALTH_DATA = {
  status: 'ok',
  service: 'kyro-api',
  version: '0.1.0',
  uptimeSeconds: 42,
} as const;

function renderWithProviders(element: React.ReactElement) {
  return render(<AppProviders>{element}</AppProviders>);
}

describe('tab scaffolding', () => {
  beforeEach(() => {
    mockedGetHealth.mockReset();
  });

  it('Home shows its route, the scaffolding notice and a reachable API', async () => {
    mockedGetHealth.mockResolvedValue(HEALTH_DATA);
    const result = await renderWithProviders(<HomeScreen />);

    expect(result.getByText('Route: (tabs)/index')).toBeTruthy();
    expect(result.getByText('Scaffolding — not implemented (M1/M2/M3).')).toBeTruthy();
    await waitFor(() => {
      expect(result.getByText(/API reachable/)).toBeTruthy();
    });
  });

  it('Home shows an honest error state with retry when the API is unreachable', async () => {
    mockedGetHealth.mockRejectedValue(new ApiError('network', 'Could not reach the Kyro API.'));
    const result = await renderWithProviders(<HomeScreen />);

    await waitFor(
      () => {
        expect(result.getByText('API unreachable.')).toBeTruthy();
      },
      { timeout: 5000 },
    );
    expect(result.getByTestId('health-retry')).toBeTruthy();
  });

  it('Home retry button re-requests the health check', async () => {
    // Both the first attempt and TanStack Query's own retry fail, so the
    // error state (with its Retry button) renders; the manual retry then
    // succeeds.
    mockedGetHealth
      .mockRejectedValueOnce(new ApiError('network', 'Could not reach the Kyro API.'))
      .mockRejectedValueOnce(new ApiError('network', 'Could not reach the Kyro API.'))
      .mockResolvedValueOnce(HEALTH_DATA);
    const result = await renderWithProviders(<HomeScreen />);

    await waitFor(
      () => {
        expect(result.getByTestId('health-retry')).toBeTruthy();
      },
      { timeout: 5000 },
    );
    await fireEvent.press(result.getByTestId('health-retry'));

    await waitFor(() => {
      expect(result.getByText(/API reachable/)).toBeTruthy();
    });
  });

  it('Discover shows its route and the scaffolding notice', async () => {
    const result = await renderWithProviders(<DiscoverScreen />);

    expect(result.getByText('Route: (tabs)/discover')).toBeTruthy();
    expect(result.getByText('Scaffolding — not implemented (M1/M2/M3).')).toBeTruthy();
  });

  it('Create states that no creation actions are enabled in M0', async () => {
    const result = await renderWithProviders(<CreateScreen />);

    expect(result.getByText('Route: (tabs)/create')).toBeTruthy();
    expect(result.getByText('No creation actions are enabled in M0.')).toBeTruthy();
    expect(result.getByText('Post')).toBeTruthy();
    expect(result.getByText('Loop')).toBeTruthy();
    expect(result.getByText('Space')).toBeTruthy();
    expect(result.getAllByText(/Not enabled in M0/)).toHaveLength(3);
  });

  it('Inbox shows its route and the scaffolding notice', async () => {
    const result = await renderWithProviders(<InboxScreen />);

    expect(result.getByText('Route: (tabs)/inbox')).toBeTruthy();
    expect(result.getByText('Scaffolding — not implemented (M1/M2/M3).')).toBeTruthy();
  });

  it('You shows its route, the scaffolding notice and the signed-out state', async () => {
    const result = await renderWithProviders(<YouScreen />);

    expect(result.getByText('Route: (tabs)/you')).toBeTruthy();
    expect(result.getByText('Scaffolding — not implemented (M1/M2/M3).')).toBeTruthy();
    expect(result.getByText(/Signed in: No/)).toBeTruthy();
  });
});

describe('tab navigator (NativeTabs)', () => {
  it('declares all five tabs with their labels', async () => {
    const result = await renderWithProviders(<TabLayout />);

    expect(result.getByTestId('native-tabs')).toBeTruthy();
    for (const name of ['index', 'discover', 'create', 'inbox', 'you']) {
      expect(result.getByTestId(`tab-trigger-${name}`)).toBeTruthy();
    }
    for (const label of ['Home', 'Discover', 'Create', 'Inbox', 'You']) {
      expect(result.getByText(label)).toBeTruthy();
    }
  });

  it('marks only Create as the prominent centre tab', async () => {
    const result = await renderWithProviders(<TabLayout />);

    expect(result.getByTestId('tab-trigger-create-prominent')).toBeTruthy();
    for (const name of ['index', 'discover', 'inbox', 'you']) {
      expect(result.queryByTestId(`tab-trigger-${name}-prominent`)).toBeNull();
    }
  });
});
