import { flushQueue } from '../core/event-queue';

export const flushEvents = (): Promise<void> => flushQueue();
