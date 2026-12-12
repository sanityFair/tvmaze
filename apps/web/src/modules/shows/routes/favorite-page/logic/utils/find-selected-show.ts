import type { Show } from '@tvmaze/contracts';

export const findSelectedShow = (shows: Show[], showId: number | null): Show | null =>
  shows.find(({ id }) => id === showId) ?? shows[0] ?? null;
