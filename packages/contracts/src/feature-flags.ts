export type FeatureFlags = {
  ticketBooking: 'off' | 'on';
  showCardDesign: 'classic' | 'tape';
};

export type FeatureFlagName = keyof FeatureFlags;
