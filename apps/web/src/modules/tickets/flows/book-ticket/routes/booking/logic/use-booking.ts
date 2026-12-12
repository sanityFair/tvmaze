import { useEffect } from 'react';
import { useLoaderData, useNavigate, useRevalidator } from 'react-router';

import { useFeatureFlag } from '~/libs/feature-flags';
import { buildBookingPath } from '~/modules/tickets/flows/book-ticket/utils/build-booking-path';

import type { BookingOutlet } from '../booking.outlet';
import type { loadBooking } from './loaders/load-booking';
import { getBookingProgress } from './utils/get-booking-progress';

export const useBooking = () => {
  const data = useLoaderData<typeof loadBooking>();
  const navigate = useNavigate();
  const { revalidate } = useRevalidator();
  const enabled = useFeatureFlag('ticketBooking') === 'on';

  useEffect(() => {
    if (!enabled) navigate('/', { replace: true });
  }, [enabled, navigate]);

  if (!data.options) return { error: data.error, retry: revalidate } as const;

  const { options, booking } = data;
  const { selection, step } = booking;
  const showId = options.show.id;
  const outlet: BookingOutlet = {
    showName: options.show.name,
    halls: options.halls,
    hall: booking.hall,
    time: booking.time,
    seat: booking.seat,
    chooseHall: (hall) => navigate(buildBookingPath(showId, 'time', { hall })),
    chooseTime: (time) =>
      navigate(buildBookingPath(showId, 'seat', { hall: selection.hall, time })),
    chooseSeat: (seat) =>
      navigate(buildBookingPath(showId, 'seat', { ...selection, seat }), {
        replace: true,
        preventScrollReset: true,
      }),
    review: () =>
      navigate(buildBookingPath(showId, 'summary', { ...selection, attempt: crypto.randomUUID() })),
  };

  return { outlet, steps: getBookingProgress(showId, step, selection) } as const;
};
