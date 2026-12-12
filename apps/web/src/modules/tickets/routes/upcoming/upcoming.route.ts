import type { RouteObject } from 'react-router';

import { requireUser } from '~/modules/auth/middleware/require-user';

import { loadUpcoming } from './logic/loaders/load-upcoming';

export const upcomingRoute: RouteObject = {
  path: 'upcoming',
  middleware: [requireUser],
  loader: loadUpcoming,
  lazy: () => import('./upcoming').then(({ Upcoming }) => ({ Component: Upcoming })),
};
