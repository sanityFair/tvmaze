import type { RouteObject } from 'react-router';

import { requireGuest } from './logic/middleware/require-guest';
import { LoginPage } from './login-page';

export const loginPageRoute: RouteObject = {
  path: 'login',
  middleware: [requireGuest],
  Component: LoginPage,
};
