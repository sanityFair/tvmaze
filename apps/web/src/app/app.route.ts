import type { RouteObject } from 'react-router';

import { analyticsPageRoute } from '~/modules/analytics/routes/analytics-page/analytics-page.route';
import { loginPageRoute } from '~/modules/auth/routes/login-page/login-page.route';
import { showsLayoutRoute } from '~/modules/shows/routes/shows-layout/shows-layout.route';

import { App } from './app';
import { AppFallback } from './app-fallback';
import { ensureFeatureFlags } from './logic/middleware/ensure-feature-flags';
import { ensureSession } from './logic/middleware/ensure-session';

export const appRoute: RouteObject = {
  Component: App,
  HydrateFallback: AppFallback,
  middleware: [ensureFeatureFlags, ensureSession],
  children: [loginPageRoute, analyticsPageRoute, showsLayoutRoute],
};
