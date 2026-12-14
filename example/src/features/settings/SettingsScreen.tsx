import { useRouter } from 'expo-router';
import { useState } from 'react';
import { sdkVersion } from 'react-native-sdk-base';
import { useSdkSettings } from '../../app-providers/SdkClientProvider';
import { appConfig } from '../../core/config';
import {
  Body,
  Button,
  Card,
  ListRow,
  Screen,
  SectionHeader,
  SwitchRow,
  TextField,
  Title,
} from '../../core/ui';

/** Runtime settings and diagnostics. The API key is never shown. */
export function SettingsScreen() {
  const router = useRouter();
  const { settings, apply } = useSdkSettings();
  const [baseUrl, setBaseUrl] = useState(settings.baseUrl);
  const [error, setError] = useState<string>();
  const [applied, setApplied] = useState(false);
  const validDraft = baseUrl.trim();

  return (
    <Screen
      keyboardAware
      footer={
        <Button
          title="Apply"
          disabled={validDraft === settings.baseUrl}
          onPress={() => {
            const failure = apply({ ...settings, baseUrl: validDraft });
            setError(failure);
            setApplied(failure === undefined);
            if (failure === undefined) setBaseUrl(validDraft);
          }}
        />
      }>
      <Title>Settings</Title>
      <SectionHeader>Connection</SectionHeader>
      <Card>
        <TextField
          label="API base URL (demo only)"
          value={baseUrl}
          onChangeText={(value) => {
            setBaseUrl(value);
            setError(undefined);
            setApplied(false);
          }}
          error={error}
        />
        <Body tone="muted">
          Changing this URL does not connect to a backend in the offline demo.
        </Body>
        {applied ? <Body announce>Demo settings applied.</Body> : null}
        <SwitchRow
          label="Simulate service error (HTTP 503)"
          value={settings.simulateFailure}
          onValueChange={(simulateFailure) => apply({ ...settings, simulateFailure })}
        />
      </Card>
      <SectionHeader>Diagnostics</SectionHeader>
      <Card>
        <ListRow label="Environment" value={appConfig.environmentLabel} />
        <ListRow label="SDK version" value={sdkVersion} />
        <ListRow label="Transport" value={appConfig.transportDescription} />
      </Card>
      <Button title="Component gallery" variant="tonal" onPress={() => router.push('/gallery')} />
    </Screen>
  );
}
