import { type MiddlewareFunction, redirect } from 'react-router';

import { getSessionStatus } from '~/modules/auth/features/session';

import { toReturnPath } from '../utils/to-return-path';

export const requireGuest: MiddlewareFunction = ({ request }) => {
  if (getSessionStatus() !== 'authenticated') return;

  const from = new URL(request.url).searchParams.get('from');
  throw redirect(toReturnPath(from));
};
