import { Injectable } from '@nestjs/common';
import type { AnalyticsEvent, AnalyticsOverview, TrackEventPayload } from '@tvmaze/contracts';

import { buildOverview } from './logic/build-overview.js';
import { appendEvents, listEvents } from './logic/event-log.js';
import { getEventOwner } from './logic/get-event-owner.js';

@Injectable()
export class AnalyticsService {
  record(events: TrackEventPayload[], userEmail: string | null): void {
    appendEvents(events.map((event) => ({ ...event, userEmail })));
  }

  overview(): AnalyticsOverview {
    return buildOverview(listEvents());
  }

  eventsOf(ownerId: string): AnalyticsEvent[] {
    return listEvents()
      .filter((event) => getEventOwner(event).id === ownerId)
      .sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));
  }
}
