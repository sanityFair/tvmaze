import { createBrowserRouter } from 'react-router';

import { useSessionStore } from '~/stores/session.store';

import { appRoute } from './app.route';

export const router = createBrowserRouter([appRoute]);

useSessionStore.subscribe((session, previous) => {
  const isSessionChange = previous.status !== 'unknown' && session.status !== previous.status;
  if (isSessionChange) router.revalidate();
});
