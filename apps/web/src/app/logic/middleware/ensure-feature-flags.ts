import type { MiddlewareFunction } from 'react-router';

import { loadFeatureFlags } from '~/libs/feature-flags';

export const ensureFeatureFlags: MiddlewareFunction = async (_args, next) => {
  await Promise.all([loadFeatureFlags(), next()]);
};
