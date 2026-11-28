import { getPrefersReducedMotion } from '../core/get-prefers-reduced-motion';

export const getScrollBehavior = (): ScrollBehavior =>
  getPrefersReducedMotion() ? 'auto' : 'smooth';
