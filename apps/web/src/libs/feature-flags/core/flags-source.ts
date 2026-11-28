import type { FeatureFlags } from '@tvmaze/contracts';

import { DEFAULT_FLAGS } from './default-flags';

const STREAM_URL = '/api/feature-flags/stream';

let flags: FeatureFlags = DEFAULT_FLAGS;
let stream: EventSource | null = null;
const listeners = new Set<() => void>();

export const getFlags = (): FeatureFlags => flags;

export const setFlags = (next: Partial<FeatureFlags>): void => {
  flags = { ...flags, ...next };
  listeners.forEach((listener) => listener());
};

const handleFlagsEvent = (event: MessageEvent<string>) => {
  setFlags(JSON.parse(event.data) as Partial<FeatureFlags>);
};

const openStream = (): EventSource => {
  const source = new EventSource(STREAM_URL);
  source.addEventListener('flags', handleFlagsEvent);
  return source;
};

export const subscribeToFlags = (listener: () => void): (() => void) => {
  listeners.add(listener);
  stream ??= openStream();

  return () => {
    listeners.delete(listener);
    if (listeners.size > 0) return;
    stream?.close();
    stream = null;
  };
};
