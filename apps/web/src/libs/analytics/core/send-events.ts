import type { TrackEventPayload, TrackEventsRequest } from '@tvmaze/contracts';

const EVENTS_URL = '/api/analytics/events';

const toBody = (events: TrackEventPayload[]): string =>
  JSON.stringify({ events } satisfies TrackEventsRequest);

export const sendEvents = async (events: TrackEventPayload[]): Promise<boolean> => {
  try {
    const response = await fetch(EVENTS_URL, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: toBody(events),
    });
    return response.ok || response.status === 400;
  } catch {
    return false;
  }
};

export const beaconEvents = (events: TrackEventPayload[]): void => {
  navigator.sendBeacon(EVENTS_URL, new Blob([toBody(events)], { type: 'application/json' }));
};
