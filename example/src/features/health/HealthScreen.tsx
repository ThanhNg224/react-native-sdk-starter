import {
  AsyncContent,
  Body,
  Button,
  Card,
  ListRow,
  Screen,
  SectionHeader,
  StatusBadge,
  Title,
} from '../../core/ui';
import { useSdkSettings } from '../../app-providers/SdkClientProvider';
import { useHealthCheck } from './use-health-check';

export function HealthScreen() {
  const query = useHealthCheck();
  const { settings, apply } = useSdkSettings();
  const simulatedFailure = query.isError && settings.simulateFailure;
  const mayCheck = !query.isError || query.error.isRetryable;
  const action = simulatedFailure ? (
    <Button
      title="Turn off simulated error"
      onPress={() => apply({ ...settings, simulateFailure: false })}
    />
  ) : mayCheck ? (
    <Button
      title={query.isError ? 'Try again' : 'Check again'}
      loading={query.isFetching}
      onPress={() => void query.refetch()}
    />
  ) : undefined;

  return (
    <Screen footer={action}>
      <Title>Service health</Title>
      <Card>
        <SectionHeader>Offline demo</SectionHeader>
        <Body tone="muted">Uses simulated responses. No request is sent to the API URL.</Body>
      </Card>
      <Card>
        <AsyncContent
          pending={query.isPending}
          refreshing={query.isRefetching}
          failure={query.error ?? undefined}
          loadingLabel="Checking..."
          refreshingLabel="Checking again...">
          {query.data !== undefined ? (
            <>
              <StatusBadge
                label={query.data.isHealthy ? 'Healthy' : 'Unhealthy'}
                tone={query.data.isHealthy ? 'success' : 'danger'}
              />
              <ListRow label="Reported" value={query.data.statusText} />
              <ListRow label="Checked at" value={query.data.checkedAt.toLocaleTimeString()} />
            </>
          ) : null}
        </AsyncContent>
      </Card>
    </Screen>
  );
}
