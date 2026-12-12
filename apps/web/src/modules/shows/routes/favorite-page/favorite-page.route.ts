import type { RouteObject } from 'react-router';

import { requireUser } from './logic/middleware/require-user';

export const favoritePageRoute: RouteObject = {
  path: 'favorites',
  middleware: [requireUser],
  lazy: () => import('./favorite-page').then(({ FavoritePage }) => ({ Component: FavoritePage })),
};
