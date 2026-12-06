import type { AnalyticsOverview } from '@tvmaze/contracts';

import { apiRequest } from '~/libs/api';

export type LoadOverviewResult =
  | { status: 'loaded'; overview: AnalyticsOverview }
  | { status: 'failed' };

export const loadAnalyticsOverview = async (): Promise<LoadOverviewResult> => {
  try {
    const overview = await apiRequest<AnalyticsOverview>('/analytics/overview');
    return { status: 'loaded', overview };
  } catch {
    return { status: 'failed' };
  }
};
