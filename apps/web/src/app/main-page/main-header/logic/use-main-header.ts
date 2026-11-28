import { selectSessionStatus, useSessionStore } from '~/stores/session.store';

import { selectFavoritesCount, useFavoritesStore } from '../../stores/favorites.store';

const pluralRules = new Intl.PluralRules('en-US');

export const useMainHeader = () => {
  const sessionStatus = useSessionStore(selectSessionStatus);
  const favoritesCount = useFavoritesStore(selectFavoritesCount);
  const showsWord = pluralRules.select(favoritesCount) === 'one' ? 'show' : 'shows';

  return {
    sessionStatus,
    favoritesCount,
    favoritesLabel: `Favorites, ${favoritesCount} ${showsWord}`,
  };
};
