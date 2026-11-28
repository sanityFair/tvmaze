import { type MiddlewareFunction, redirect } from 'react-router';

import { useSessionStore } from '~/stores/session.store';

const toReturnPath = (from: string | null) =>
  from?.startsWith('/') && !from.startsWith('//') ? from : '/';

export const requireGuest: MiddlewareFunction = ({ request }) => {
  if (useSessionStore.getState().status !== 'authenticated') return;

  const from = new URL(request.url).searchParams.get('from');
  throw redirect(toReturnPath(from));
};
