import type { AnalyticsEvent } from '@tvmaze/contracts';

import { apiRequest } from '~/libs/api';

export type LoadUserEventsResult =
  | { status: 'loaded'; events: AnalyticsEvent[] }
  | { status: 'failed' }
  | { status: 'cancelled' };

export const loadUserEvents = async (
  { userId }: { userId: string },
  signal: AbortSignal,
): Promise<LoadUserEventsResult> => {
  try {
    const path = `/analytics/users/${encodeURIComponent(userId)}/events`;
    const events = await apiRequest<AnalyticsEvent[]>(path, { signal });
    return signal.aborted ? { status: 'cancelled' } : { status: 'loaded', events };
  } catch {
    return signal.aborted ? { status: 'cancelled' } : { status: 'failed' };
  }
};
