import { flushEvents, track } from '~/libs/analytics';
import { apiRequest } from '~/libs/api';

import { endSession } from '../stores/session.store';

export const logOut = async (): Promise<void> => {
  track({ name: 'auth.signed-out', props: {} });
  await flushEvents();

  try {
    await apiRequest<void>('/auth/logout', { method: 'POST' });
  } catch {}

  endSession();
};
