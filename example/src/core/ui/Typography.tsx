import { StyleSheet, Text } from 'react-native';
import { typography, useTheme } from '../theme';

export function Title({ children }: { children: string }) {
  const theme = useTheme();
  return (
    <Text accessibilityRole="header" style={[styles.title, { color: theme.text }]}>
      {children}
    </Text>
  );
}

export function Body({
  children,
  tone,
  announce,
}: {
  children: string;
  tone?: 'danger' | 'muted';
  announce?: boolean;
}) {
  const theme = useTheme();
  const color = tone === 'danger' ? theme.danger : tone === 'muted' ? theme.textMuted : theme.text;
  return (
    <Text
      accessibilityLiveRegion={announce ? 'polite' : undefined}
      style={[styles.body, { color }]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: typography.headline,
  body: typography.body,
});
