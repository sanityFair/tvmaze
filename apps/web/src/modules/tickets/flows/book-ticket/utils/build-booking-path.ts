export type BookingStep = 'hall' | 'time' | 'seat' | 'summary';
export type Selection = { hall?: string; time?: string; seat?: string; attempt?: string };

export const buildBookingPath = (showId: number, step: BookingStep, selection: Selection = {}) => {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(selection)) {
    if (value) search.set(key, value);
  }
  const pathname = step === 'hall' ? `/book/${showId}` : `/book/${showId}/${step}`;
  return search.size ? `${pathname}?${search}` : pathname;
};
