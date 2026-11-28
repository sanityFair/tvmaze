import type { RouteObject } from 'react-router';

import { requireGuest } from './logic/middleware/require-guest';

export const loginPageRoute: RouteObject = {
  path: 'login',
  middleware: [requireGuest],
  lazy: () => import('./login-page').then(({ LoginPage }) => ({ Component: LoginPage })),
};
