import type { SessionResponse } from '@tvmaze/contracts';

import { track } from '~/libs/analytics';
import { apiRequest } from '~/libs/api';
import { useSessionStore } from '~/stores/session.store';

export const restoreSession = async (): Promise<void> => {
  const session = useSessionStore.getState();

  try {
    const { user } = await apiRequest<SessionResponse>('/auth/me');
    session.signIn({ user });
    track({ name: 'auth.session-restored', props: {} });
  } catch {
    session.signOut();
  }
};
