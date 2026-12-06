import type { RouteObject } from 'react-router';

import { analyticsPageRoute } from './analytics-page/analytics-page.route';
import { App } from './app';
import { AppFallback } from './app-fallback';
import { ensureFeatureFlags } from './logic/middleware/ensure-feature-flags';
import { ensureSession } from './logic/middleware/ensure-session';
import { loginPageRoute } from './login-page/login-page.route';
import { mainPageRoute } from './main-page/main-page.route';

export const appRoute: RouteObject = {
  Component: App,
  HydrateFallback: AppFallback,
  middleware: [ensureFeatureFlags, ensureSession],
  children: [loginPageRoute, analyticsPageRoute, mainPageRoute],
};
