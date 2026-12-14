import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SdkClientProvider } from '../app-providers/SdkClientProvider';
import { resolveTheme, useThemeScheme } from '../core/theme';

export default function RootLayout() {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { retry: false } } })
  );
  const scheme = useThemeScheme();
  const theme = resolveTheme(scheme);
  const navigationTheme = scheme === 'dark' ? DarkTheme : DefaultTheme;
  return (
    <ThemeProvider
      value={{
        ...navigationTheme,
        colors: {
          ...navigationTheme.colors,
          background: theme.background,
          card: theme.surface,
          primary: theme.primary,
          text: theme.text,
          border: theme.outline,
          notification: theme.danger,
        },
      }}>
      <SdkClientProvider>
        <QueryClientProvider client={queryClient}>
          <StatusBar style="auto" />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen
              name="gallery"
              options={{ headerShown: true, title: 'Gallery', headerBackTitle: 'Back' }}
            />
          </Stack>
        </QueryClientProvider>
      </SdkClientProvider>
    </ThemeProvider>
  );
}
