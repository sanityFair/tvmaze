import { formatCount } from '~/app/main-page/libs/plural';
import { selectSessionStatus, useSessionStore } from '~/stores/session.store';

import { selectFavoritesCount, useFavoritesStore } from '../../stores/favorites.store';

export const useMainHeader = () => {
  const sessionStatus = useSessionStore(selectSessionStatus);
  const favoritesCount = useFavoritesStore(selectFavoritesCount);

  return {
    sessionStatus,
    favoritesCount,
    favoritesLabel: `Favorites, ${formatCount(favoritesCount, { one: 'show', other: 'shows' })}`,
  };
};
