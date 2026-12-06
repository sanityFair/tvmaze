import { BadRequestException } from '@nestjs/common';
import type { AnalyticsEventName, TrackEventPayload, TrackedEvent } from '@tvmaze/contracts';

import { EVENT_SCHEMA, isEventName } from './event-schema.js';
import { isRecord } from './is-record.js';
import { matchesRule } from './matches-rule.js';
import { parseEventContext } from './parse-event-context.js';

const MAX_EVENTS = 50;

const parseProps = (name: AnalyticsEventName, raw: unknown): Record<string, unknown> => {
  const source = isRecord(raw) ? raw : {};
  const props: Record<string, unknown> = {};

  for (const [key, rule] of Object.entries(EVENT_SCHEMA[name])) {
    const value = source[key] ?? null;
    if (!matchesRule(value, rule)) {
      throw new BadRequestException(`"${name}" has an invalid "${key}"`);
    }
    props[key] = value;
  }
  return props;
};

const parseEvent = (raw: unknown): TrackEventPayload => {
  if (!isRecord(raw)) throw new BadRequestException('Every event must be an object');
  if (!isEventName(raw.name)) throw new BadRequestException('Unknown event name');

  const event = { name: raw.name, props: parseProps(raw.name, raw.props) } as TrackedEvent;
  return { ...event, ...parseEventContext(raw) };
};

export const parseTrackEvents = (body: unknown): TrackEventPayload[] => {
  const events = isRecord(body) ? body.events : undefined;
  if (!Array.isArray(events) || events.length === 0 || events.length > MAX_EVENTS) {
    throw new BadRequestException(`"events" must contain 1 to ${MAX_EVENTS} events`);
  }
  return events.map(parseEvent);
};
