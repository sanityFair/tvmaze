import type { AnalyticsEvent } from '@tvmaze/contracts';

const MAX_EVENTS = 5000;

const events: AnalyticsEvent[] = [];
const knownIds = new Set<string>();

export const appendEvents = (incoming: AnalyticsEvent[]): void => {
  for (const event of incoming) {
    if (knownIds.has(event.id)) continue;

    events.push(event);
    knownIds.add(event.id);
    const evicted = events.length > MAX_EVENTS ? events.shift() : undefined;
    if (evicted) knownIds.delete(evicted.id);
  }
};

export const listEvents = (): readonly AnalyticsEvent[] => events;
