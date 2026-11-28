import { setUnauthorizedHandler } from '~/libs/api';
import { useSessionStore } from '~/stores/session.store';

export const watchSessionExpiry = (): void => {
  setUnauthorizedHandler(() => useSessionStore.getState().signOut());
};
