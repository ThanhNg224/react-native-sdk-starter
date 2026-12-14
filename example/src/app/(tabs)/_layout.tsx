import { Tabs } from 'expo-router';
import { useWindowDimensions } from 'react-native';
import { minTouchTarget, spacing, typography, useTheme } from '../../core/theme';

export default function TabsLayout() {
  const theme = useTheme();
  const { fontScale } = useWindowDimensions();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: theme.surface },
        headerTintColor: theme.text,
        tabBarStyle: {
          backgroundColor: theme.surfaceTonal,
          borderTopWidth: 0,
          minHeight: minTouchTarget + spacing.xs * Math.max(1, fontScale),
        },
        tabBarItemStyle: { minHeight: minTouchTarget },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarIconStyle: { display: 'none' },
        tabBarLabelStyle: { fontSize: typography.label.fontSize, marginBottom: spacing.xs },
      }}>
      <Tabs.Screen name="health" options={{ title: 'Health' }} />
      <Tabs.Screen name="device" options={{ title: 'Device' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}
