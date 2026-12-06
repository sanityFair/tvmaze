import type { AnalyticsOverview } from '@tvmaze/contracts';
import { useEffect, useState } from 'react';

import { loadAnalyticsOverview } from './tasks/load-analytics-overview';

type OverviewState = { status: 'loading' | 'error' | 'ready'; overview: AnalyticsOverview | null };

export const useAnalyticsOverview = () => {
  const [state, setState] = useState<OverviewState>({ status: 'loading', overview: null });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let isActive = true;

    loadAnalyticsOverview().then((result) => {
      if (!isActive) return;
      if (result.status === 'loaded') setState({ status: 'ready', overview: result.overview });
      else setState((current) => ({ ...current, status: current.overview ? 'ready' : 'error' }));
    });

    return () => {
      isActive = false;
    };
  }, [version]);

  return { ...state, version, refresh: () => setVersion((current) => current + 1) };
};
