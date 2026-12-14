import {
  Body,
  Button,
  Card,
  ErrorState,
  ListRow,
  LoadingState,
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
        {query.isPending ? <LoadingState label="Checking..." /> : null}
        {query.isRefetching ? <LoadingState label="Checking again..." /> : null}
        {query.isError ? (
          <ErrorState message={query.error.message} requestId={query.error.requestId} />
        ) : null}
        {query.data !== undefined ? (
          <>
            {query.isError || query.isRefetching ? (
              <SectionHeader>Previous result</SectionHeader>
            ) : null}
            <StatusBadge
              label={query.data.isHealthy ? 'Healthy' : 'Unhealthy'}
              tone={query.data.isHealthy ? 'success' : 'danger'}
            />
            <ListRow label="Reported" value={query.data.statusText} />
            <ListRow label="Checked at" value={query.data.checkedAt.toLocaleTimeString()} />
          </>
        ) : null}
      </Card>
    </Screen>
  );
}
