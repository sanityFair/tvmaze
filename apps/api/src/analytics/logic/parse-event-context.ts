import { BadRequestException } from '@nestjs/common';
import type { EventContext } from '@tvmaze/contracts';

import { parseFlagValue } from '../../feature-flags/logic/parse-flag-update.js';
import { isRecord } from './is-record.js';

const ID_PATTERN = /^[\w-]{1,64}$/;
const MAX_PATH_LENGTH = 200;
const VIEWPORTS = ['mobile', 'desktop'] as const;

const readId = (raw: Record<string, unknown>, key: string): string => {
  const value = raw[key];
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) {
    throw new BadRequestException(`"${key}" must be an identifier`);
  }
  return value;
};

const readPath = (value: unknown): string => {
  if (typeof value !== 'string' || !value.startsWith('/') || value.length > MAX_PATH_LENGTH) {
    throw new BadRequestException('"path" must be an app path');
  }
  return value;
};

const readDate = (value: unknown): string => {
  const date = new Date(typeof value === 'string' ? value : Number.NaN);
  if (Number.isNaN(date.getTime())) throw new BadRequestException('"occurredAt" must be a date');
  return date.toISOString();
};

const readViewport = (value: unknown): EventContext['viewport'] => {
  const match = VIEWPORTS.find((viewport) => viewport === value);
  if (!match) throw new BadRequestException(`"viewport" must be one of: ${VIEWPORTS.join(', ')}`);
  return match;
};

export const parseEventContext = (raw: Record<string, unknown>): EventContext => {
  const flags = isRecord(raw.flags) ? raw.flags : {};

  return {
    id: readId(raw, 'id'),
    visitorId: readId(raw, 'visitorId'),
    sessionId: readId(raw, 'sessionId'),
    path: readPath(raw.path),
    occurredAt: readDate(raw.occurredAt),
    flags: {
      ticketBooking: parseFlagValue('ticketBooking', flags.ticketBooking ?? 'off'),
      showCardDesign: parseFlagValue('showCardDesign', flags.showCardDesign),
    },
    viewport: readViewport(raw.viewport),
  };
};
