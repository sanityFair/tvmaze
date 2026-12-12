import { type RouteObject, redirect } from 'react-router';

import { analyticsPageRoute } from '~/modules/analytics/routes/analytics-page/analytics-page.route';
import { favoritePageRoute } from '~/modules/shows/routes/favorite-page/favorite-page.route';
import { showSearchPageRoute } from '~/modules/shows/routes/show-search-page/show-search-page.route';
import { bookingRoute } from '~/modules/tickets/flows/book-ticket/routes/booking/booking.route';
import { upcomingRoute } from '~/modules/tickets/routes/upcoming/upcoming.route';

import { MainLayout } from './main-layout';

export const mainLayoutRoute: RouteObject = {
  Component: MainLayout,
  children: [
    showSearchPageRoute,
    favoritePageRoute,
    upcomingRoute,
    bookingRoute,
    analyticsPageRoute,
    { path: '*', loader: () => redirect('/') },
  ],
};
