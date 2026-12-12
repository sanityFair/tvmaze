const STAGGER_MS = 40;
const MAX_STAGGER_MS = 600;

export const getAnimationDelay = (index: number): string =>
  `${Math.min(index * STAGGER_MS, MAX_STAGGER_MS)}ms`;
