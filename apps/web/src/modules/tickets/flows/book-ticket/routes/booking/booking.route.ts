import type { RouteObject } from 'react-router';

import { requireUser } from '~/modules/auth/middleware/require-user';
import { selectHallRoute } from '~/modules/tickets/flows/book-ticket/routes/select-hall/select-hall.route';
import { selectSeatRoute } from '~/modules/tickets/flows/book-ticket/routes/select-seat/select-seat.route';
import { selectSessionRoute } from '~/modules/tickets/flows/book-ticket/routes/select-session/select-session.route';
import { summaryRoute } from '~/modules/tickets/flows/book-ticket/routes/summary/summary.route';

import { Booking } from './booking';
import { loadBooking } from './logic/loaders/load-booking';
import { requireBooking } from './logic/middleware/require-booking';

export const bookingRoute: RouteObject = {
  path: 'book/:showId',
  Component: Booking,
  middleware: [requireBooking, requireUser],
  loader: loadBooking,
  shouldRevalidate: () => true,
  children: [selectHallRoute, selectSessionRoute, selectSeatRoute, summaryRoute],
};
