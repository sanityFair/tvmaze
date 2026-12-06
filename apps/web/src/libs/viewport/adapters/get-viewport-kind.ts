import { getViewportWidth } from '../core/get-viewport-width';

const DESKTOP_MIN_WIDTH = 768;

export type ViewportKind = 'mobile' | 'desktop';

export const getViewportKind = (): ViewportKind =>
  getViewportWidth() >= DESKTOP_MIN_WIDTH ? 'desktop' : 'mobile';
