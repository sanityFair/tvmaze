import type { MiddlewareFunction } from 'react-router';
import { redirect } from 'react-router';

import { getFeatureFlags, loadFeatureFlags } from '~/libs/feature-flags';

export const requireBooking: MiddlewareFunction = async () => {
  await loadFeatureFlags();
  if (getFeatureFlags().ticketBooking !== 'on') throw redirect('/');
};
