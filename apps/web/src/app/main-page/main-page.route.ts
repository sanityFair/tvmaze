import { type RouteObject, redirect } from 'react-router';

import { FavoritePage } from './favorite-page/favorite-page';
import { requireUser } from './logic/middleware/require-user';
import { MainPage } from './main-page';
import { ShowSearchPage } from './show-search-page/show-search-page';

export const mainPageRoute: RouteObject = {
  Component: MainPage,
  children: [
    { index: true, Component: ShowSearchPage },
    { path: 'favorites', middleware: [requireUser], Component: FavoritePage },
    { path: '*', loader: () => redirect('/') },
  ],
};
