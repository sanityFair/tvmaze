import { useOutletContext } from 'react-router';

import type { MainLayoutOutlet } from '~/routes/main-layout/main-layout.outlet';

import { useSearchCriteria } from './use-search-criteria';
import { useSearchResults } from './use-search-results';
import { describeResults } from './utils/describe-results';
import { describeSearchFailure } from './utils/describe-search-failure';
import { getSearchStatus } from './utils/get-search-status';

export const useShowSearchPage = () => {
  const { onSignIn } = useOutletContext<MainLayoutOutlet>();
  const search = useSearchCriteria();
  const { results, isLoading, failure } = useSearchResults(search.criteria);

  const status = getSearchStatus(search.criteria.q, results, failure);
  const hasResults = status === 'results' && results !== null;
  const view = describeResults(hasResults ? results : null);

  const errorMessage = failure ? describeSearchFailure(failure) : null;
  const isShowingPreviousResults = status === 'results' || status === 'empty';

  return {
    query: search.criteria.q,
    isLoading,
    onQueryChange: search.setQuery,

    status,
    errorMessage,
    inlineErrorMessage: isShowingPreviousResults ? errorMessage : null,

    hasResults,
    shows: view.shows,
    summary: view.summary,

    hasGenres: view.genres.length > 0,
    genres: view.genres,
    selectedGenre: search.criteria.genre,
    onGenreChange: search.setGenre,

    hasPages: view.totalPages > 1,
    page: view.page,
    totalPages: view.totalPages,
    onPageChange: search.setPage,

    onSignIn,
  };
};
