import { useLocation, useSearchParams } from 'react-router';

import { selectSessionStatus, useSessionStore } from '~/stores/session.store';

export type SessionAccess = 'user' | 'guest';

type SessionGateResult = { kind: 'pending' } | { kind: 'allow' } | { kind: 'redirect'; to: string };

const toReturnPath = (from: string | null) =>
  from?.startsWith('/') && !from.startsWith('//') ? from : '/';

export const useSessionGate = (access: SessionAccess): SessionGateResult => {
  const status = useSessionStore(selectSessionStatus);
  const { pathname, search } = useLocation();
  const [searchParams] = useSearchParams();

  if (status === 'unknown') return { kind: 'pending' };

  const needsSignIn = access === 'user' && status === 'anonymous';
  if (needsSignIn) {
    return { kind: 'redirect', to: `/login?from=${encodeURIComponent(pathname + search)}` };
  }

  const isAlreadySignedIn = access === 'guest' && status === 'authenticated';
  if (isAlreadySignedIn) return { kind: 'redirect', to: toReturnPath(searchParams.get('from')) };

  return { kind: 'allow' };
};
