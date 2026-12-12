import type { SearchCriteria } from '../tasks/search-shows';

export const toSearchParams = ({ q, genre, page }: SearchCriteria): URLSearchParams => {
  const params = new URLSearchParams();
  if (q === '') return params;

  params.set('q', q);
  if (genre) params.set('genre', genre);
  if (page > 1) params.set('page', String(page));
  return params;
};
