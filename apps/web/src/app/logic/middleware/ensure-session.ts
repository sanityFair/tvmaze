import type { MiddlewareFunction } from 'react-router';

import { useSessionStore } from '~/stores/session.store';

import { restoreSession } from '../tasks/restore-session';

export const ensureSession: MiddlewareFunction = async () => {
  if (useSessionStore.getState().status === 'unknown') await restoreSession();
};
