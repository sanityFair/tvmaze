import type { BookingOptions } from '@tvmaze/contracts';
import { redirect, type LoaderFunctionArgs } from 'react-router';

import { apiRequest, toApiFailure } from '~/libs/api';
import { buildBookingPath } from '~/modules/tickets/flows/book-ticket/utils/build-booking-path';
import { isValidBookingAttempt } from '~/modules/tickets/flows/book-ticket/utils/is-valid-booking-attempt';
import { parseShowId } from '~/modules/tickets/flows/book-ticket/utils/parse-show-id';
import { readBooking } from '~/modules/tickets/flows/book-ticket/utils/read-booking';

export const loadBooking = async ({ request, params }: LoaderFunctionArgs) => {
  const showId = parseShowId(params.showId);
  if (showId === null) throw redirect('/');

  let options: BookingOptions;
  try {
    options = await apiRequest<BookingOptions>(`/shows/${showId}/booking-options`, {
      signal: request.signal,
    });
  } catch (reason) {
    return { error: toApiFailure(reason).message } as const;
  }

  const booking = readBooking(options, new URL(request.url));
  if (booking.redirectTo) throw redirect(booking.redirectTo);

  if (booking.step === 'summary' && !isValidBookingAttempt(booking.attemptId)) {
    const path = buildBookingPath(showId, 'summary', {
      ...booking.selection,
      attempt: crypto.randomUUID(),
    });
    throw redirect(path);
  }

  return { options, booking } as const;
};
