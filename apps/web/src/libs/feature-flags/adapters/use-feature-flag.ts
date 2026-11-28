import type { FeatureFlagName, FeatureFlags } from '@tvmaze/contracts';
import { useSyncExternalStore } from 'react';

import { getFlags, subscribeToFlags } from '../core/flags-source';

export const useFeatureFlag = <Name extends FeatureFlagName>(name: Name): FeatureFlags[Name] =>
  useSyncExternalStore(subscribeToFlags, () => getFlags()[name]);
