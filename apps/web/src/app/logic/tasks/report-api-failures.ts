import { track } from '~/libs/analytics';
import { setRequestFailedHandler } from '~/libs/api';

import { isTechnicalFailure } from '../utils/is-technical-failure';

export const reportApiFailures = (): void => {
  setRequestFailedHandler((failure) => {
    if (!isTechnicalFailure(failure)) return;
    track({ name: 'api.failed', props: { path: failure.path, status: failure.status } });
  });
};
