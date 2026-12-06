import { track } from '~/libs/analytics';
import { setRequestFailedHandler } from '~/libs/api';

export const reportApiFailures = (): void => {
  setRequestFailedHandler(({ path, status }) => {
    track({ name: 'api.failed', props: { path, status } });
  });
};
