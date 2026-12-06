import { track } from '~/libs/analytics';
import { setUnauthorizedHandler } from '~/libs/api';
import { useSessionStore } from '~/stores/session.store';

export const watchSessionExpiry = (): void => {
  setUnauthorizedHandler(() => {
    const session = useSessionStore.getState();
    if (session.status === 'authenticated') track({ name: 'auth.session-expired', props: {} });
    session.signOut();
  });
};
