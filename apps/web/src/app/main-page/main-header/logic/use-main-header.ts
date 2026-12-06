import { useNavigate } from 'react-router';

import { formatCount } from '~/libs/plural';
import { selectSessionStatus, useSessionStore } from '~/stores/session.store';

import { selectFavoritesCount, useFavoritesStore } from '../../stores/favorites.store';

export const useMainHeader = () => {
  const navigate = useNavigate();
  const sessionStatus = useSessionStore(selectSessionStatus);
  const favoritesCount = useFavoritesStore(selectFavoritesCount);

  return {
    sessionStatus,
    favoritesCount,
    onOpenAnalytics: () => navigate('/analytics'),
    favoritesLabel: `Favorites, ${formatCount(favoritesCount, { one: 'show', other: 'shows' })}`,
  };
};
