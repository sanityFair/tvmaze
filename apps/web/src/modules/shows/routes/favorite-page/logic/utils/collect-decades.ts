import type { Show } from '@tvmaze/contracts';

import { getDecade } from './get-decade';

export const collectDecades = (shows: Show[]): string[] => {
  const decades = new Set(shows.map(getDecade).filter((decade) => decade !== null));
  return [...decades].sort();
};
