import type { FavoritesStatus } from '~/app/main-page/stores/favorites.store';

export type FavoritePageStatus = 'loading' | 'error' | 'empty' | 'list';

export const getFavoritePageStatus = (
  loadStatus: FavoritesStatus,
  count: number,
): FavoritePageStatus => {
  if (loadStatus === 'error') return 'error';
  if (loadStatus !== 'ready') return 'loading';
  return count === 0 ? 'empty' : 'list';
};
