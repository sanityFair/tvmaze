import { createElement } from 'react';
import type { RouteObject } from 'react-router';

import { SessionGate } from '~/components/session-gate/session-gate';

import { LoginPage } from './login-page';

export const loginPageRoute: RouteObject = {
  element: createElement(SessionGate, { access: 'guest' }),
  children: [{ path: 'login', Component: LoginPage }],
};
