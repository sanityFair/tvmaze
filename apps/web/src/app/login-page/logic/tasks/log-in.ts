import type { LoginRequest, SessionResponse } from '@tvmaze/contracts';

import { apiRequest, toApiFailure } from '~/libs/api';
import { useSessionStore } from '~/stores/session.store';

export type LogInResult = 'signed-in' | 'invalid-email' | 'failed';

export const logIn = async ({ email }: { email: string }): Promise<LogInResult> => {
  const session = useSessionStore.getState();

  try {
    const { user } = await apiRequest<SessionResponse>('/auth/login', {
      method: 'POST',
      body: { email: email.trim() } satisfies LoginRequest,
    });
    session.signIn({ user });
    return 'signed-in';
  } catch (reason) {
    const isInvalidEmail = toApiFailure(reason).kind === 'invalid-request';
    return isInvalidEmail ? 'invalid-email' : 'failed';
  }
};
