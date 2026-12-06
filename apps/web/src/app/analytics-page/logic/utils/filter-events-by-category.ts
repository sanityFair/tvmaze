import type { AnalyticsEvent } from '@tvmaze/contracts';

import { type EventCategory, getEventCategory } from './get-event-category';

export const filterEventsByCategory = (
  events: AnalyticsEvent[],
  category: EventCategory | null,
): AnalyticsEvent[] => {
  if (category === null) return events;
  return events.filter((event) => getEventCategory(event) === category);
};
