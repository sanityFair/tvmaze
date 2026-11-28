import { createSignedToken, readSignedToken } from '../core/signed-token.js';

export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const DEV_SECRET = 'tvmaze-dev-session-secret';

type SessionPayload = {
  email: string;
  exp: number;
};

const getSecret = (): string => {
  const secret = process.env.SESSION_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('SESSION_SECRET must be set in production');
  }
  return DEV_SECRET;
};

const isSessionPayload = (value: unknown): value is SessionPayload =>
  typeof value === 'object' &&
  value !== null &&
  'email' in value &&
  typeof value.email === 'string' &&
  'exp' in value &&
  typeof value.exp === 'number';

export const createSessionToken = (email: string, now = Date.now()): string => {
  const payload: SessionPayload = { email, exp: now + SESSION_TTL_MS };
  return createSignedToken(payload, getSecret());
};

export const readSessionToken = (token: string, now = Date.now()): string | null => {
  const payload = readSignedToken(token, getSecret());
  if (!isSessionPayload(payload)) return null;
  return payload.exp > now ? payload.email : null;
};
