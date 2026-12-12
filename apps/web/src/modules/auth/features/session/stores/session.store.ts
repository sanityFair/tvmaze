import type { SessionUser } from '@tvmaze/contracts';
import { create } from 'zustand';

type SessionStatus = 'unknown' | 'authenticated' | 'anonymous';

type SessionState = {
  status: SessionStatus;
  user: SessionUser | null;
};

const useSessionStore = create<SessionState>()(() => ({ status: 'unknown', user: null }));

const selectEmail = (state: SessionState) => state.user?.email ?? null;
const selectStatus = (state: SessionState) => state.status;

export const getSessionStatus = () => selectStatus(useSessionStore.getState());
export const getSessionEmail = () => selectEmail(useSessionStore.getState());
export const useSessionStatus = () => useSessionStore(selectStatus);
export const useSessionEmail = () => useSessionStore(selectEmail);

export const startSession = ({ user }: { user: SessionUser }) =>
  useSessionStore.setState({ status: 'authenticated', user });

export const endSession = () => useSessionStore.setState({ status: 'anonymous', user: null });

export const subscribeToSessionStatus = (
  listener: (status: SessionStatus, previous: SessionStatus) => void,
) =>
  useSessionStore.subscribe((current, previous) => {
    if (current.status !== previous.status) listener(current.status, previous.status);
  });
