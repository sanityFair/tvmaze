import { track } from '~/libs/analytics';
import { setUnauthorizedHandler } from '~/libs/api';
import { endSession, getSessionStatus } from '~/modules/auth/features/session';

export const watchSessionExpiry = (): void => {
  setUnauthorizedHandler(() => {
    if (getSessionStatus() === 'authenticated') track({ name: 'auth.session-expired', props: {} });
    endSession();
  });
};
