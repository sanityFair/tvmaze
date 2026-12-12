import type { AnalyticsEvent } from '@tvmaze/contracts';

export type EventSession = { id: string; events: AnalyticsEvent[] };

export const groupEventsBySession = (events: AnalyticsEvent[]): EventSession[] =>
  events.reduce<EventSession[]>((sessions, event) => {
    const current = sessions.at(-1);
    if (current?.id === event.sessionId) current.events.push(event);
    else sessions.push({ id: event.sessionId, events: [event] });
    return sessions;
  }, []);
