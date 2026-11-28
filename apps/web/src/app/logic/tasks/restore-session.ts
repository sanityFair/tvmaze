import type { SessionResponse } from '@tvmaze/contracts';

import { apiRequest } from '~/libs/api';
import { useSessionStore } from '~/stores/session.store';

export const restoreSession = async (): Promise<void> => {
  const session = useSessionStore.getState();

  try {
    const { user } = await apiRequest<SessionResponse>('/auth/me');
    session.signIn({ user });
  } catch {
    session.signOut();
  }
};
