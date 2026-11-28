import { fetchFeatureFlags } from '~/libs/api';

import { setFlags } from '../core/flags-source';

let loading: Promise<void> | null = null;

export const loadFeatureFlags = (): Promise<void> =>
  (loading ??= fetchFeatureFlags().then(setFlags, () => {}));
