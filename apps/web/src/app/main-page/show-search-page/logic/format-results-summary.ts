import { formatCount } from '~/app/main-page/libs/plural';

const pluralizeShows = (count: number) => formatCount(count, { one: 'show', other: 'shows' });

export const formatResultsSummary = (
  filteredCount: number,
  totalCount: number,
  genre: string | null,
): string =>
  genre
    ? `${genre}: ${filteredCount} of ${pluralizeShows(totalCount)}`
    : `Found ${pluralizeShows(totalCount)}`;
