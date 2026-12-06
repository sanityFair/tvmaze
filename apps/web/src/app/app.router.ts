import { createBrowserRouter, type RouterState } from 'react-router';

import { useSessionStore } from '~/stores/session.store';

import { appRoute } from './app.route';
import { trackPageView } from './logic/tasks/track-page-view';

export const router = createBrowserRouter([appRoute]);

useSessionStore.subscribe((session, previous) => {
  const isSessionChange = previous.status !== 'unknown' && session.status !== previous.status;
  if (isSessionChange) router.revalidate();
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
