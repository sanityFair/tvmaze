import { type MiddlewareFunction, redirect } from 'react-router';

import { useSessionStore } from '~/stores/session.store';

export const requireUser: MiddlewareFunction = ({ request }) => {
  if (useSessionStore.getState().status === 'authenticated') return;

  const { pathname, search } = new URL(request.url);
  throw redirect(`/login?from=${encodeURIComponent(pathname + search)}`);
};
