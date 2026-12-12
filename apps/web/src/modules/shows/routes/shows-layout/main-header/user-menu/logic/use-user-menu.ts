import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { logOut, useSessionEmail } from '~/modules/auth/features/session';

export const useUserMenu = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const email = useSessionEmail();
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
