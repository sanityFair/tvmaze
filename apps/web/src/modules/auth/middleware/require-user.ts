import { type MiddlewareFunction, redirect } from 'react-router';

import { getSessionStatus } from '~/modules/auth/features/session';
import { buildSignInPath } from '~/modules/auth/utils/build-sign-in-path';

export const requireUser: MiddlewareFunction = ({ request }) => {
  if (getSessionStatus() === 'authenticated') return;

  const { pathname, search } = new URL(request.url);
  throw redirect(buildSignInPath(pathname + search));
};
