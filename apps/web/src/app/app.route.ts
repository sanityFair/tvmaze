import type { RouteObject } from 'react-router';

import { loginPageRoute } from '~/modules/auth/routes/login-page/login-page.route';
import { mainLayoutRoute } from '~/routes/main-layout/main-layout.route';

import { App } from './app';
import { AppFallback } from './app-fallback';
import { ensureFeatureFlags } from './logic/middleware/ensure-feature-flags';
import { ensureSession } from './logic/middleware/ensure-session';

export const appRoute: RouteObject = {
  Component: App,
  HydrateFallback: AppFallback,
  middleware: [ensureFeatureFlags, ensureSession],
  children: [loginPageRoute, mainLayoutRoute],
};
