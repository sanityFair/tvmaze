import type { Show } from '@tvmaze/contracts';

export const mergeRetainedShows = (retained: Show[], current: Show[]): Show[] => {
  const known = new Set(retained.map(({ id }) => id));
  const added = current.filter(({ id }) => !known.has(id));
  return added.length > 0 ? [...added, ...retained] : retained;
};
