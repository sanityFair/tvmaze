import type { LoginRequest, SessionResponse } from '@tvmaze/contracts';

import { flushEvents, track } from '~/libs/analytics';
import { apiRequest, toApiFailure } from '~/libs/api';
import { useSessionStore } from '~/stores/session.store';

export type LogInResult = 'signed-in' | 'invalid-email' | 'failed';

export const logIn = async ({ email }: { email: string }): Promise<LogInResult> => {
  const session = useSessionStore.getState();
  await flushEvents();

  try {
    const { user } = await apiRequest<SessionResponse>('/auth/login', {
      method: 'POST',
      body: { email: email.trim() } satisfies LoginRequest,
    });
    session.signIn({ user });
    track({ name: 'auth.signed-in', props: {} });
    flushEvents();
    return 'signed-in';
  } catch (reason) {
    const isInvalidEmail = toApiFailure(reason).kind === 'invalid-request';
    const result = isInvalidEmail ? 'invalid-email' : 'failed';
    track({ name: 'auth.sign-in-failed', props: { reason: result } });
    return result;
  }
};
