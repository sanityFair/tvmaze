import { useSyncExternalStore } from 'react';

import { getViewportWidth } from '../core/get-viewport-width';
import { subscribeToResize } from '../core/subscribe-to-resize';

export const useViewportWidth = (): number =>
  useSyncExternalStore(subscribeToResize, getViewportWidth);
