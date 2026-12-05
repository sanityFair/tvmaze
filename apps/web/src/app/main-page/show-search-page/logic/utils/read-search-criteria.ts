import type { SearchCriteria } from '../tasks/search-shows';
import { readPage } from './read-page';

export const readSearchCriteria = (params: URLSearchParams): SearchCriteria => ({
  q: params.get('q')?.trim() ?? '',
  genre: params.get('genre') || null,
  page: readPage(params.get('page')),
});
