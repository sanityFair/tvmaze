import { createBrowserRouter, type RouterState } from 'react-router';

import { subscribeToSessionStatus } from '~/modules/auth/features/session';

import { appRoute } from './app.route';
import { trackPageView } from './logic/tasks/track-page-view';

export const router = createBrowserRouter([appRoute]);

subscribeToSessionStatus((_status, previous) => {
  if (previous !== 'unknown') router.revalidate();
});

let viewedPath: string | null = null;

const handleRouterState = ({ initialized, navigation, location }: RouterState) => {
  const isSettled = initialized && navigation.state === 'idle';
  if (!isSettled || location.pathname === viewedPath) return;

  viewedPath = location.pathname;
  trackPageView({ pathname: location.pathname });
};

handleRouterState(router.state);
router.subscribe(handleRouterState);
