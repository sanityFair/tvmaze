import type { RouteObject } from 'react-router';

export const analyticsPageRoute: RouteObject = {
  path: 'analytics',
  lazy: () =>
    import('./analytics-page').then(({ AnalyticsPage }) => ({ Component: AnalyticsPage })),
};
