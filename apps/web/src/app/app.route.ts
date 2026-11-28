import type { RouteObject } from 'react-router';

import { App } from './app';
import { loginPageRoute } from './login-page/login-page.route';
import { mainPageRoute } from './main-page/main-page.route';

export const appRoute: RouteObject = {
  Component: App,
  children: [loginPageRoute, mainPageRoute],
};
