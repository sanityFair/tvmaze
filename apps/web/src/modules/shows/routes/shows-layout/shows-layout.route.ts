import { type RouteObject, redirect } from 'react-router';

import { favoritePageRoute } from '~/modules/shows/routes/favorite-page/favorite-page.route';
import { showSearchPageRoute } from '~/modules/shows/routes/show-search-page/show-search-page.route';

import { ShowsLayout } from './shows-layout';

export const showsLayoutRoute: RouteObject = {
  Component: ShowsLayout,
  children: [showSearchPageRoute, favoritePageRoute, { path: '*', loader: () => redirect('/') }],
};
