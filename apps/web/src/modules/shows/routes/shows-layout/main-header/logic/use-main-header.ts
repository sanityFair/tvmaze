import { useNavigate } from 'react-router';

import { formatCount } from '~/libs/plural';
import { useSessionStatus } from '~/modules/auth/features/session';
import { useFavoritesCount } from '~/modules/shows/features/favorites';

export const useMainHeader = () => {
  const navigate = useNavigate();
  const sessionStatus = useSessionStatus();
  const favoritesCount = useFavoritesCount();

  return {
    sessionStatus,
    favoritesCount,
    onOpenAnalytics: () => navigate('/analytics'),
    favoritesLabel: `Favorites, ${formatCount(favoritesCount, { one: 'show', other: 'shows' })}`,
  };
};
