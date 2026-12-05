import { type MiddlewareFunction, redirect } from 'react-router';

import { useSessionStore } from '~/stores/session.store';

import { buildSignInPath } from '../utils/build-sign-in-path';

export const requireUser: MiddlewareFunction = ({ request }) => {
  if (useSessionStore.getState().status === 'authenticated') return;

  const { pathname, search } = new URL(request.url);
  throw redirect(buildSignInPath(pathname + search));
};
