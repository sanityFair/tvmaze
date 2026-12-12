import type { FavoritesStatus } from '~/modules/shows/features/favorites';

export type FavoritePageStatus = 'loading' | 'error' | 'empty' | 'list';

export const getFavoritePageStatus = (
  loadStatus: FavoritesStatus,
  count: number,
): FavoritePageStatus => {
  if (loadStatus === 'error') return 'error';
  if (loadStatus !== 'ready') return 'loading';
  return count === 0 ? 'empty' : 'list';
};
