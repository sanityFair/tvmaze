import type { IncomingMessage } from 'node:http';

import { readSessionToken } from '../../libs/session-token/index.js';
import { readSessionCookie } from './session-cookie.js';

export const readOptionalUser = (request: IncomingMessage): string | null => {
  const token = readSessionCookie(request);
  return token ? readSessionToken(token) : null;
};
