import { BadRequestException } from '@nestjs/common';
import type { TicketPurchase } from '@tvmaze/contracts';

import { isValidShowId } from './is-valid-show-id.js';

const isValidBookingAttempt = (value: unknown): value is string =>
  typeof value === 'string' && /^[\w-]{8,64}$/.test(value);

export const parseTicketPurchase = (body: unknown): TicketPurchase => {
  if (!body || typeof body !== 'object') throw new BadRequestException('Invalid ticket purchase');

  const { showId, hallId, startsAt, seat, attemptId } = body as Record<string, unknown>;
  if (
    !isValidShowId(showId) ||
    typeof hallId !== 'string' ||
    typeof startsAt !== 'string' ||
    typeof seat !== 'string' ||
    !isValidBookingAttempt(attemptId)
  ) {
    throw new BadRequestException('Invalid ticket purchase');
  }
  return { showId, hallId, startsAt, seat, attemptId };
};
