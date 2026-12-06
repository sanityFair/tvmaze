import type { FeatureFlags } from '@tvmaze/contracts';

import { getFlags } from '../core/flags-source';

export const getFeatureFlags = (): FeatureFlags => getFlags();
