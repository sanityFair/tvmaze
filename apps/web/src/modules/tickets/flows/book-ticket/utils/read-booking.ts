import type { BookingOptions, CinemaHall } from '@tvmaze/contracts';

import { buildBookingPath, type BookingStep, type Selection } from './build-booking-path';
import { readBookingQuery } from './read-booking-query';

const readBookingStep = (pathname: string): BookingStep => {
  const segment = pathname.replace(/\/$/, '').split('/').at(-1);
  return segment === 'time' || segment === 'seat' || segment === 'summary' ? segment : 'hall';
};

const findAvailableSeat = (hall: CinemaHall, seatId: string | null) =>
  hall.rows.flatMap(({ seats }) => seats).find((seat) => seat.id === seatId && seat.available)?.id;

const getMissingStep = (step: BookingStep, selection: Selection): BookingStep | undefined => {
  if (step !== 'hall' && !selection.hall) return 'hall';
  if ((step === 'seat' || step === 'summary') && !selection.time) return 'time';
  if (step === 'summary' && !selection.seat) return 'seat';
};

export const readBooking = (options: BookingOptions, url: URL) => {
  const step = readBookingStep(url.pathname);
  const query = readBookingQuery(url.searchParams);
  const hall = options.halls.find(({ id }) => id === query.hallId);
  const time = hall?.sessions.find((startsAt) => startsAt === query.startsAt);
  const seat = hall && time ? findAvailableSeat(hall, query.seat) : undefined;
  const selection = { hall: hall?.id, time, seat };

  const missingStep = getMissingStep(step, selection);
  const redirectTo = missingStep
    ? buildBookingPath(options.show.id, missingStep, selection)
    : undefined;

  return { step, hall, time, seat, selection, attemptId: query.attemptId, redirectTo };
};
