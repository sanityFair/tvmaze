import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { selectUserEmail, useSessionStore } from '~/stores/session.store';

import { logOut } from './tasks/log-out';

export const useUserMenu = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const email = useSessionStore(selectUserEmail);
  const [isLoggingOut, setLoggingOut] = useState(false);

  const handleLogOut = () => {
    setLoggingOut(true);
    const isOnPersonalPage = pathname === '/favorites';
    if (isOnPersonalPage) navigate('/', { replace: true });
    logOut();
  };

  return {
    email: email ?? '',
    isLoggingOut,
    onLogOut: handleLogOut,
  };
};
