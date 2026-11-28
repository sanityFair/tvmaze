import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { FeatureFlagName, FeatureFlags } from '@tvmaze/contracts';

import { FLAG_VALUES } from './flag-registry.js';

const isFlagName = (name: string): name is FeatureFlagName => Object.hasOwn(FLAG_VALUES, name);

export const parseFlagName = (name: string): FeatureFlagName => {
  if (!isFlagName(name)) throw new NotFoundException(`Unknown feature flag "${name}"`);
  return name;
};

export const parseFlagValue = <Name extends FeatureFlagName>(
  name: Name,
  value: unknown,
): FeatureFlags[Name] => {
  const allowed = FLAG_VALUES[name];
  const match = allowed.find((option) => option === value);

  if (match === undefined) {
    throw new BadRequestException(`"value" must be one of: ${allowed.join(', ')}`);
  }
  return match;
};
