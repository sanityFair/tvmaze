import type { FeatureFlags } from '@tvmaze/contracts';

import { apiRequest } from '~/libs/api';

import { setFlags } from '../core/flags-source';

let loading: Promise<void> | null = null;

const keepDefaultFlags = () => {};

export const loadFeatureFlags = (): Promise<void> => {
  if (!loading)
    loading = apiRequest<FeatureFlags>('/feature-flags').then(setFlags, keepDefaultFlags);
  return loading;
};
