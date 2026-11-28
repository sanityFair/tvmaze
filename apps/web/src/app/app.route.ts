import type { RouteObject } from 'react-router';

import { App } from './app';
import { AppFallback } from './app-fallback';
import { ensureSession } from './logic/middleware/ensure-session';
import { loginPageRoute } from './login-page/login-page.route';
import { mainPageRoute } from './main-page/main-page.route';

export const appRoute: RouteObject = {
  Component: App,
  HydrateFallback: AppFallback,
  middleware: [ensureSession],
  children: [loginPageRoute, mainPageRoute],
};
