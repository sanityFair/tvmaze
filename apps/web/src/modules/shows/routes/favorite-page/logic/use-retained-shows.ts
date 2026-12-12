import type { Show } from '@tvmaze/contracts';
import { useState } from 'react';

import { mergeRetainedShows } from './utils/merge-retained-shows';

export const useRetainedShows = (shows: Show[]) => {
  const [retained, setRetained] = useState(shows);
  const [previousShows, setPreviousShows] = useState(shows);

  if (shows !== previousShows) {
    setPreviousShows(shows);
    setRetained(mergeRetainedShows(retained, shows));
  }

  return retained;
};
