import { AsyncContent, Body, Button, Card, ListRow, Screen, Title } from '../../core/ui';
import { useDeviceDetails } from './use-device-details';

export function DeviceScreen() {
  const query = useDeviceDetails();
  const mayRead = !query.isError || query.error.isRetryable;
  return (
    <Screen
      footer={
        mayRead ? (
          <Button
            title={query.isError ? 'Try again' : 'Read again'}
            loading={query.isFetching}
            onPress={() => void query.refetch()}
          />
        ) : undefined
      }>
      <Title>Device</Title>
      <Body tone="muted">Reads local app and device information through the native module.</Body>
      <Card>
        <AsyncContent
          pending={query.isPending}
          refreshing={query.isRefetching}
          failure={query.error ?? undefined}
          loadingLabel="Reading..."
          refreshingLabel="Reading again...">
          {query.data !== undefined ? (
            <>
              <ListRow label="Platform" value={query.data.platformLabel} />
              <ListRow label="OS version" value={query.data.osVersion} />
              <ListRow label="App ID" value={query.data.appId} />
              <ListRow label="App version" value={query.data.appVersionLabel} />
            </>
          ) : null}
        </AsyncContent>
      </Card>
    </Screen>
  );
}
