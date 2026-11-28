import type { FeatureFlags } from '@tvmaze/contracts';

import { apiRequest } from '../core/http-client';

export const fetchFeatureFlags = (): Promise<FeatureFlags> =>
  apiRequest<FeatureFlags>('/feature-flags');
