import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { resolveTheme, type ThemeScheme } from '../src/core/theme';
import { AsyncContent, Body, Button, Screen, TextField } from '../src/core/ui';
import { GalleryScreen } from '../src/features/gallery/GalleryScreen';

jest.mock('react-native', () => {
  const native = jest.requireActual<typeof import('react-native')>('react-native');
  return Object.create(native, { useWindowDimensions: { value: jest.fn() } });
});

jest.mock('expo-router', () => ({
  Stack: { Screen: () => null },
  useLocalSearchParams: () => ({ scheme: 'dark' }),
}));
jest.mock('expo-status-bar', () => ({ StatusBar: () => null }));

const dimensions = jest.mocked(useWindowDimensions);

beforeEach(() => dimensions.mockReturnValue({ width: 320, height: 640, fontScale: 2, scale: 2 }));

function luminance(color: string) {
  const keys = color.slice(1).match(/.{2}/g) ?? [];
  const linear = keys.map((channel) => {
    const value = Number.parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const [r = 0, g = 0, b = 0] = linear;
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
}

function contrast(a: string, b: string) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe.each<ThemeScheme>(['light', 'dark'])('%s theme', (scheme) => {
  it('meets text contrast for semantic foreground/background pairs', () => {
    const c = resolveTheme(scheme);
    for (const bg of [c.background, c.surface, c.surfaceTonal]) {
      expect(contrast(c.text, bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(c.textMuted, bg)).toBeGreaterThanOrEqual(4.5);
    }
    for (const [fg, bg] of [
      [c.onPrimary, c.primary],
      [c.onPrimaryContainer, c.primaryContainer],
      [c.onSuccessContainer, c.successContainer],
      [c.onDangerContainer, c.dangerContainer],
      [c.textMuted, c.dangerContainer],
      [c.text, c.dangerContainer],
      [c.danger, c.surface],
      [c.primary, c.surfaceTonal],
    ]) {
      expect(contrast(fg!, bg!)).toBeGreaterThanOrEqual(4.5);
    }
    expect(contrast(c.outline, c.surfaceTonal)).toBeGreaterThanOrEqual(3);
  });
});

it('bounds the page on tablets without losing the 320dp / 200% input and action', async () => {
  const page = () => (
    <Screen keyboardAware footer={<Button title="Save this configuration" onPress={() => {}} />}>
      <TextField
        label="API base URL (demo only)"
        value="https://api.example.test"
        onChangeText={() => {}}
      />
    </Screen>
  );
  const { rerender } = await render(page());
  const layout = () => StyleSheet.flatten(screen.getByTestId('sdk-example-content').props.style);
  expect(layout()).toMatchObject({ width: '100%', paddingHorizontal: 16, maxWidth: 680 });
  const button = screen.getByRole('button', { name: 'Save this configuration' });
  expect(StyleSheet.flatten(button.props.style).minHeight).toBeGreaterThanOrEqual(48);
  expect(screen.getByLabelText('API base URL (demo only)')).toBeTruthy();
  dimensions.mockReturnValue({ width: 1024, height: 768, fontScale: 2, scale: 2 });
  await rerender(page());
  expect(layout()).toMatchObject({ paddingHorizontal: 24, maxWidth: 680 });
});

it('renders a distinct empty state and previous result with support ID when refresh fails', async () => {
  const { rerender } = await render(
    <AsyncContent loadingLabel="Loading..." refreshingLabel="Checking again..." />
  );
  expect(screen.getByRole('header', { name: 'Nothing here yet' })).toBeTruthy();
  await rerender(
    <AsyncContent
      loadingLabel="Loading..."
      refreshingLabel="Checking again..."
      failure={{ message: 'Could not reach service.', requestId: 'req-test' }}>
      <Body>Last check succeeded</Body>
    </AsyncContent>
  );
  expect(screen.getByRole('alert', { name: 'Could not reach service.' })).toBeTruthy();
  expect(screen.getByRole('header', { name: 'Previous result' })).toBeTruthy();
  expect(screen.getByText('req-test').props.selectable).toBe(true);
});

it('opens the gallery in dark mode from its route and switches without losing state examples', async () => {
  await render(<GalleryScreen />);
  const darkSwitch = () => screen.getByRole('switch', { name: 'Dark preview' });
  expect(darkSwitch()).toBeChecked();
  expect(screen.getByText('Unhealthy')).toHaveStyle({
    color: resolveTheme('dark').onDangerContainer,
  });
  await fireEvent.press(darkSwitch());
  expect(darkSwitch()).not.toBeChecked();
  expect(screen.getByText('Unhealthy')).toHaveStyle({
    color: resolveTheme('light').onDangerContainer,
  });
  const loading = screen.getByRole('button', { name: 'Loading' });
  expect(loading).toBeBusy();
  expect(loading).toBeDisabled();
  expect(within(loading).getByText('Loading')).toBeTruthy();
});
