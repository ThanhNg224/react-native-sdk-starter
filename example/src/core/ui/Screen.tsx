import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { layout, spacing, useTheme } from '../theme';

/** A scrollable, width-limited page. The footer remains reachable with large text. */
export function Screen({
  children,
  footer,
  keyboardAware = false,
}: {
  children: ReactNode;
  footer?: ReactNode;
  keyboardAware?: boolean;
}) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  return (
    <KeyboardAvoidingView
      style={styles.root}
      enabled={keyboardAware && Platform.OS === 'ios'}
      behavior="padding">
      <ScrollView
        style={{ backgroundColor: theme.background }}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="automatic">
        <View
          testID="sdk-example-content"
          style={[
            styles.screen,
            { paddingHorizontal: width >= layout.wideBreakpoint ? spacing.md : spacing.sm },
          ]}>
          <View style={styles.content}>{children}</View>
          {footer}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1 },
  screen: {
    flexGrow: 1,
    width: '100%',
    alignSelf: 'center',
    maxWidth: layout.contentMaxWidth,
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  content: { gap: spacing.sm },
});
