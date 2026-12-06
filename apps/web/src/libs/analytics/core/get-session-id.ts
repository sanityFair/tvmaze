import { createId } from './create-id';
import { readStorage } from './read-storage';
import { writeStorage } from './write-storage';

const SESSION_KEY = 'tvmaze_analytics_session';
const SESSION_TIMEOUT_MS = 30 * 60 * 1000;
const session = () => window.sessionStorage;

type StoredSession = { id: string; lastActivityAt: number };

const readSession = (): StoredSession | null => {
  try {
    return JSON.parse(readStorage(session, SESSION_KEY) ?? 'null') as StoredSession | null;
  } catch {
    return null;
  }
};

export const getSessionId = (now = Date.now()): string => {
  const stored = readSession();
  const isActive = stored !== null && now - stored.lastActivityAt < SESSION_TIMEOUT_MS;
  const id = isActive ? stored.id : createId();

  writeStorage(session, SESSION_KEY, JSON.stringify({ id, lastActivityAt: now }));
  return id;
};
