import { useEffect } from 'react';

import { watchSessionExpiry } from './tasks/watch-session-expiry';

export const useApp = () => {
  useEffect(() => {
    watchSessionExpiry();
  }, []);
};
