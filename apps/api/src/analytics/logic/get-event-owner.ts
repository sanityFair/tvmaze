import type { AnalyticsEvent, AnalyticsUser } from '@tvmaze/contracts';

export type EventOwner = Pick<AnalyticsUser, 'id' | 'kind' | 'label'>;

const SHORT_ID_LENGTH = 4;

export const getEventOwner = ({ userEmail, visitorId }: AnalyticsEvent): EventOwner => {
  if (userEmail) return { id: userEmail, kind: 'user', label: userEmail };
  return {
    id: visitorId,
    kind: 'anonymous',
    label: `Anonymous #${visitorId.slice(0, SHORT_ID_LENGTH)}`,
  };
};
