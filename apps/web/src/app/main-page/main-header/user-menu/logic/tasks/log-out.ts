import { flushEvents, track } from '~/libs/analytics';
import { apiRequest } from '~/libs/api';
import { useSessionStore } from '~/stores/session.store';

export const logOut = async (): Promise<void> => {
  const session = useSessionStore.getState();
  track({ name: 'auth.signed-out', props: {} });
  await flushEvents();

  try {
    await apiRequest<void>('/auth/logout', { method: 'POST' });
  } catch {}

  session.signOut();
};
