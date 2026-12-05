import type { Show } from '@tvmaze/contracts';

export const collectRemovedShowIds = (shows: Show[], favoriteShows: Show[]): Set<number> => {
  const favoriteIds = new Set(favoriteShows.map(({ id }) => id));
  return new Set(shows.filter(({ id }) => !favoriteIds.has(id)).map(({ id }) => id));
};
