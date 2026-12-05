import { useCallback } from 'react';
import { useSearchParams } from 'react-router';

import { readSearchCriteria } from './utils/read-search-criteria';
import { toSearchParams } from './utils/to-search-params';

export const useSearchCriteria = () => {
  const [params, setParams] = useSearchParams();

  const criteria = readSearchCriteria(params);

  const setQuery = useCallback(
    (q: string) => setParams(toSearchParams({ q, genre: null, page: 1 }), { replace: true }),
    [setParams],
  );

  return {
    criteria,
    setQuery,
    setGenre: (genre: string | null) => setParams(toSearchParams({ ...criteria, genre, page: 1 })),
    setPage: (page: number) => setParams(toSearchParams({ ...criteria, page })),
  };
};
