import type { AnalyticsEvent } from '@tvmaze/contracts';

import { describeEvent } from './describe-event';
import { describeSession } from './describe-session';
import { formatEventTime } from './format-event-time';
import { getEventCategory } from './get-event-category';
import { groupEventsBySession } from './group-events-by-session';

const toTimelineItem = (event: AnalyticsEvent) => ({
  id: event.id,
  time: formatEventTime(event.occurredAt),
  category: getEventCategory(event),
  ...describeEvent(event),
});

export type TimelineItem = ReturnType<typeof toTimelineItem>;

export const buildTimeline = (events: AnalyticsEvent[]) =>
  groupEventsBySession(events).map((session) => ({
    id: session.id,
    label: describeSession(session),
    items: session.events.map(toTimelineItem),
  }));

export type TimelineSession = ReturnType<typeof buildTimeline>[number];
