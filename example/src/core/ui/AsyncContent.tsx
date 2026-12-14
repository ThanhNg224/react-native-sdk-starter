import type { ReactNode } from 'react';
import type { AppFailure } from '../errors';
import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';
import { LoadingState } from './LoadingState';
import { SectionHeader } from './SectionHeader';

type Props = {
  children?: ReactNode;
  pending?: boolean;
  refreshing?: boolean;
  failure?: Pick<AppFailure, 'message' | 'requestId'>;
  loadingLabel: string;
  refreshingLabel: string;
};

/** Shared status semantics; the screen owns retry decisions and actions. */
export function AsyncContent({
  children,
  pending,
  refreshing,
  failure,
  loadingLabel,
  refreshingLabel,
}: Props) {
  if (pending) return <LoadingState label={loadingLabel} />;
  return (
    <>
      {refreshing ? <LoadingState label={refreshingLabel} /> : null}
      {failure ? <ErrorState message={failure.message} requestId={failure.requestId} /> : null}
      {children != null ? (
        <>
          {refreshing || failure ? <SectionHeader>Previous result</SectionHeader> : null}
          {children}
        </>
      ) : !failure && !refreshing ? (
        <EmptyState
          title="Nothing here yet"
          message="Results will appear here after a successful request."
        />
      ) : null}
    </>
  );
}
