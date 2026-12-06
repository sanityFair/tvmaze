import { useEffect } from 'react';

import { useAutocapture } from '~/libs/analytics';

import { reportApiFailures } from './tasks/report-api-failures';
import { watchSessionExpiry } from './tasks/watch-session-expiry';

export const useApp = () => {
  useAutocapture();

  useEffect(() => {
    watchSessionExpiry();
    reportApiFailures();
  }, []);
};
