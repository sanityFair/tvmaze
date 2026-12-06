import type { TrackedEvent } from '@tvmaze/contracts';

import { getFeatureFlags } from '~/libs/feature-flags';
import { getViewportKind } from '~/libs/viewport';

import { createId } from '../core/create-id';
import { enqueueEvent } from '../core/event-queue';
import { getSessionId } from '../core/get-session-id';
import { getVisitorId } from '../core/get-visitor-id';

export const track = (event: TrackedEvent): void => {
  enqueueEvent({
    ...event,
    id: createId(),
    visitorId: getVisitorId(),
    sessionId: getSessionId(),
    path: window.location.pathname,
    occurredAt: new Date().toISOString(),
    flags: getFeatureFlags(),
    viewport: getViewportKind(),
  });
};
