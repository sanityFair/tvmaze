import type { AnalyticsEvent, AnalyticsOverview, AnalyticsUser } from '@tvmaze/contracts';

import { getEventOwner } from './get-event-owner.js';

const addEvent = (user: AnalyticsUser | undefined, event: AnalyticsEvent): AnalyticsUser => {
  if (!user) {
    const { occurredAt } = event;
    return {
      ...getEventOwner(event),
      eventCount: 1,
      firstSeenAt: occurredAt,
      lastSeenAt: occurredAt,
    };
  }

  return {
    ...user,
    eventCount: user.eventCount + 1,
    firstSeenAt: event.occurredAt < user.firstSeenAt ? event.occurredAt : user.firstSeenAt,
    lastSeenAt: event.occurredAt > user.lastSeenAt ? event.occurredAt : user.lastSeenAt,
  };
};

export const buildOverview = (events: readonly AnalyticsEvent[]): AnalyticsOverview => {
  const users = new Map<string, AnalyticsUser>();
  for (const event of events) {
    const { id } = getEventOwner(event);
    users.set(id, addEvent(users.get(id), event));
  }

  const list = [...users.values()].sort((a, b) => b.lastSeenAt.localeCompare(a.lastSeenAt));
  const countKind = (kind: AnalyticsUser['kind']) =>
    list.filter((user) => user.kind === kind).length;

  return {
    stats: { users: countKind('user'), anonymous: countKind('anonymous'), events: events.length },
    users: list,
  };
};
