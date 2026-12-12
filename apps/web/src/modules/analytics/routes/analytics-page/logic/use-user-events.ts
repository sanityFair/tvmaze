import type { AnalyticsEvent } from '@tvmaze/contracts';
import { useEffect, useState } from 'react';

import { loadUserEvents } from './tasks/load-user-events';

type UserEventsState = {
  userId: string | null;
  settledKey: string | null;
  events: AnalyticsEvent[];
  isFailed: boolean;
};

const INITIAL_STATE: UserEventsState = {
  userId: null,
  settledKey: null,
  events: [],
  isFailed: false,
};

export const useUserEvents = (userId: string | null, version: number) => {
  const [state, setState] = useState(INITIAL_STATE);
  const key = userId === null ? null : `${userId}:${version}`;

  useEffect(() => {
    if (userId === null) return;
    const request = new AbortController();

    loadUserEvents({ userId }, request.signal).then((result) => {
      if (result.status === 'loaded') {
        setState({ userId, settledKey: key, events: result.events, isFailed: false });
      }
      if (result.status === 'failed') {
        setState((current) => ({ ...current, userId, settledKey: key, isFailed: true }));
      }
    });

    return () => request.abort();
  }, [userId, key]);

  const isSameUser = userId !== null && state.userId === userId;
  const isSettled = state.settledKey === key;

  return {
    events: isSameUser ? state.events : [],
    isLoading: userId !== null && !isSettled,
    isFailed: isSettled && state.isFailed,
  };
};
