import type { Show } from '@tvmaze/contracts';

import { getDecade } from './get-decade';

export const filterShowsByDecade = (shows: Show[], decade: string | null): Show[] => {
  if (decade === null) return shows;
  return shows.filter((show) => getDecade(show) === decade);
};
