import type { ClickTarget } from '@tvmaze/contracts';
import { useEffect } from 'react';

import { listenToClicks } from '../core/listen-to-clicks';
import { track } from './track';

export const useAutocapture = (): void => {
  useEffect(
    () =>
      listenToClicks(({ target, value }) => {
        track({ name: 'ui.clicked', props: { target: target as ClickTarget, value } });
      }),
    [],
  );
};
