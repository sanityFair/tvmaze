import type { FeatureFlags } from '@tvmaze/contracts';

type FlagValues = { readonly [Name in keyof FeatureFlags]: readonly FeatureFlags[Name][] };

export const FLAG_VALUES: FlagValues = {
  ticketBooking: ['off', 'on'],
  showCardDesign: ['classic', 'tape'],
};

export const DEFAULT_FLAGS: FeatureFlags = {
  ticketBooking: 'off',
  showCardDesign: 'classic',
};
