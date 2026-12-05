import { type MiddlewareFunction, redirect } from 'react-router';

import { useSessionStore } from '~/stores/session.store';

import { toReturnPath } from '../utils/to-return-path';

export const requireGuest: MiddlewareFunction = ({ request }) => {
  if (useSessionStore.getState().status !== 'authenticated') return;

  const from = new URL(request.url).searchParams.get('from');
  throw redirect(toReturnPath(from));
};
