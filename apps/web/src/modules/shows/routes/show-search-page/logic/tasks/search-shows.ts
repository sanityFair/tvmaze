import type { ShowsPage, ShowsPageQuery } from '@tvmaze/contracts';

import { track } from '~/libs/analytics';
import { apiRequest, toApiFailure } from '~/libs/api';

const PAGE_SIZE = 3;

export type SearchCriteria = {
  q: string;
  genre: string | null;
  page: number;
};

export type SearchFailure =
  | { reason: 'offline' | 'rate-limited' | 'unavailable' | 'server-error' }
  | { reason: 'rejected'; message: string };

export type SearchShowsResult =
  | { status: 'loaded'; results: ShowsPage }
  | { status: 'failed'; failure: SearchFailure }
  | { status: 'cancelled' };

const toFailure = (reason: unknown): SearchFailure => {
  const { kind, message } = toApiFailure(reason);
  switch (kind) {
    case 'offline':
    case 'rate-limited':
    case 'unavailable':
    case 'server-error':
      return { reason: kind };
    default:
      return { reason: 'rejected', message };
  }
};

export const searchShows = async (
  { q, genre, page }: SearchCriteria,
  signal: AbortSignal,
): Promise<SearchShowsResult> => {
  try {
    const query: ShowsPageQuery = { q, genre: genre ?? undefined, page, pageSize: PAGE_SIZE };
    const results = await apiRequest<ShowsPage>('/shows', { query, signal });
    if (signal.aborted) return { status: 'cancelled' };

    track({ name: 'search.performed', props: { query: q, genre, page, total: results.total } });
    return { status: 'loaded', results };
  } catch (reason) {
    if (signal.aborted) return { status: 'cancelled' };

    const failure = toFailure(reason);
    track({ name: 'search.failed', props: { query: q, reason: failure.reason } });
    return { status: 'failed', failure };
  }
};
