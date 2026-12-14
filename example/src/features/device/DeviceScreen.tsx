import {
  Body,
  Button,
  Card,
  ErrorState,
  ListRow,
  LoadingState,
  Screen,
  SectionHeader,
  Title,
} from '../../core/ui';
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
        {query.isPending ? <LoadingState label="Reading..." /> : null}
        {query.isRefetching ? <LoadingState label="Reading again..." /> : null}
        {query.isError ? (
          <ErrorState message={query.error.message} requestId={query.error.requestId} />
        ) : null}
        {query.data !== undefined ? (
          <>
            {query.isError || query.isRefetching ? (
              <SectionHeader>Previous result</SectionHeader>
            ) : null}
            <ListRow label="Platform" value={query.data.platformLabel} />
            <ListRow label="OS version" value={query.data.osVersion} />
            <ListRow label="App ID" value={query.data.appId} />
            <ListRow label="App version" value={query.data.appVersionLabel} />
          </>
        ) : null}
      </Card>
    </Screen>
  );
}
