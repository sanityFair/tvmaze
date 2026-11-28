export type FeatureFlags = {
  showCardDesign: 'classic' | 'tape';
};

export type FeatureFlagName = keyof FeatureFlags;
