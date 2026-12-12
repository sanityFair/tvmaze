import type { SessionResponse } from '@tvmaze/contracts';

import { track } from '~/libs/analytics';
import { apiRequest } from '~/libs/api';

import { endSession, startSession } from '../stores/session.store';

export const restoreSession = async (): Promise<void> => {
  try {
    const { user } = await apiRequest<SessionResponse>('/auth/me');
    startSession({ user });
    track({ name: 'auth.session-restored', props: {} });
  } catch {
    endSession();
  }
};
