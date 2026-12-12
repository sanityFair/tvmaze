import {
  buildBookingPath,
  type BookingStep,
  type Selection,
} from '~/modules/tickets/flows/book-ticket/utils/build-booking-path';

const steps: { key: BookingStep; label: string }[] = [
  { key: 'hall', label: 'Hall' },
  { key: 'time', label: 'Time' },
  { key: 'seat', label: 'Seat' },
  { key: 'summary', label: 'Summary' },
];

export const getBookingProgress = (showId: number, step: BookingStep, selection: Selection) => {
  const currentIndex = steps.findIndex(({ key }) => key === step);

  return steps.map(({ key, label }, index) => ({
    key,
    label: `${index + 1}. ${label}`,
    active: key === step,
    href: index < currentIndex ? buildBookingPath(showId, key, selection) : undefined,
  }));
};
