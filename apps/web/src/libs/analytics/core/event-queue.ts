import type { TrackEventPayload } from '@tvmaze/contracts';

import { beaconEvents, sendEvents } from './send-events';

const BATCH_SIZE = 10;
const FLUSH_DELAY_MS = 2000;
const RETRY_DELAYS_MS = [1000, 3000];

const queue: TrackEventPayload[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;
let flushing: Promise<void> = Promise.resolve();
let isPageHideHandled = false;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const sendWithRetry = async (batch: TrackEventPayload[]): Promise<void> => {
  for (const delay of [0, ...RETRY_DELAYS_MS]) {
    if (delay > 0) await wait(delay);
    if (await sendEvents(batch)) return;
  }
};

const drain = async (): Promise<void> => {
  while (queue.length > 0) await sendWithRetry(queue.splice(0, BATCH_SIZE));
};

const flushOnPageHide = () => {
  if (queue.length > 0) beaconEvents(queue.splice(0, queue.length));
};

export const flushQueue = (): Promise<void> => {
  if (timer) clearTimeout(timer);
  timer = null;
  flushing = flushing.then(drain);
  return flushing;
};

export const enqueueEvent = (event: TrackEventPayload): void => {
  if (!isPageHideHandled) {
    window.addEventListener('pagehide', flushOnPageHide);
    isPageHideHandled = true;
  }

  queue.push(event);
  if (queue.length >= BATCH_SIZE) flushQueue();
  else timer ??= setTimeout(flushQueue, FLUSH_DELAY_MS);
};
