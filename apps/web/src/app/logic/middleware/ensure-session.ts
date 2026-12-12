import type { MiddlewareFunction } from 'react-router';

import { getSessionStatus, restoreSession } from '~/modules/auth/features/session';

export const ensureSession: MiddlewareFunction = async () => {
  if (getSessionStatus() === 'unknown') await restoreSession();
};
