import type { ShowsPage } from '@tvmaze/contracts';

import { formatResultsSummary } from './format-results-summary';

const NO_RESULTS = { shows: [], summary: '', genres: [], page: 1, totalPages: 1 };

export const describeResults = (results: ShowsPage | null) => {
  if (results === null) return NO_RESULTS;

  return {
    shows: results.items,
    summary: formatResultsSummary(results.total, results.totalUnfiltered, results.genre),
    genres: results.genres,
    page: results.page,
    totalPages: results.totalPages,
  };
};
