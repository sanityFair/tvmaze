import { createElement } from 'react';
import { type RouteObject, redirect } from 'react-router';

import { SessionGate } from '~/components/session-gate/session-gate';

import { FavoritePage } from './favorite-page/favorite-page';
import { MainPage } from './main-page';
import { ShowSearchPage } from './show-search-page/show-search-page';

export const mainPageRoute: RouteObject = {
  Component: MainPage,
  children: [
    { index: true, Component: ShowSearchPage },
    {
      element: createElement(SessionGate, { access: 'user' }),
      children: [{ path: 'favorites', Component: FavoritePage }],
    },
    { path: '*', loader: () => redirect('/') },
  ],
};
