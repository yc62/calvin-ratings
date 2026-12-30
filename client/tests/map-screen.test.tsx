// Renders the Map tab: the floor picker swaps the library floor plan.
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';

import { Chip } from '@/components/chip';
import { MapScreen } from '@/screens/map-screen';

jest.mock('react-native-webview', () => ({ WebView: () => null }));

const SAFE_AREA = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

function render() {
  let renderer!: ReactTestRenderer;
  act(() => {
    renderer = create(
      <SafeAreaProvider initialMetrics={SAFE_AREA}>
        <MapScreen />
      </SafeAreaProvider>,
    );
  });
  return renderer;
}

const planCount = (view: ReactTestRenderer, floor: string) =>
  view.root.findAll((node) => String(node.props.accessibilityLabel).startsWith(`Hekman Library ${floor} plan`)).length;

describe('MapScreen', () => {
  it('shows floor 2 first and swaps the plan when another floor is picked', () => {
    const view = render();
    expect(planCount(view, 'Floor 2')).toBeGreaterThan(0);

    const floor4 = view.root.findAllByType(Chip).find((chip) => chip.props.label === 'Floor 4')!;
    act(() => floor4.props.onPress());

    expect(planCount(view, 'Floor 2')).toBe(0);
    expect(planCount(view, 'Floor 4')).toBeGreaterThan(0);
    expect(view.root.findAllByType(Chip).filter((chip) => chip.props.selected).map((chip) => chip.props.label)).toEqual([
      'Floor 4',
    ]);
    act(() => view.unmount());
  });
});
