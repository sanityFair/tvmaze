import { redirect, type ActionFunctionArgs } from 'react-router';

import { isValidBookingAttempt } from '~/modules/tickets/flows/book-ticket/utils/is-valid-booking-attempt';
import { parseShowId } from '~/modules/tickets/flows/book-ticket/utils/parse-show-id';
import { readBookingQuery } from '~/modules/tickets/flows/book-ticket/utils/read-booking-query';

import { purchaseTicket } from '../tasks/purchase-ticket';

export const confirmTicket = async ({ params, request }: ActionFunctionArgs) => {
  const showId = parseShowId(params.showId);
  const { hallId, startsAt, seat, attemptId } = readBookingQuery(new URL(request.url).searchParams);

  if (showId === null || !isValidBookingAttempt(attemptId)) {
    return { error: 'Invalid ticket purchase' };
  }
  if (!hallId || !startsAt || !seat) return { error: 'Choose an available screening and seat' };

  const result = await purchaseTicket({ showId, hallId, startsAt, seat, attemptId });
  if (result.success) throw redirect('/upcoming');
  return { error: result.error };
};
