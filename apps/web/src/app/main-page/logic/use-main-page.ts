import { useEffect } from 'react';

import { selectSessionStatus, useSessionStore } from '~/stores/session.store';

import type { MainPageOutlet } from '../main-page.outlet';
import { useFavoritesStore } from '../stores/favorites.store';
import { loadFavorites } from './tasks/load-favorites';
import { useFavoritesRoute } from './use-favorites-route';
import { useSignInRoute } from './use-sign-in-route';

export const useMainPage = () => {
  const favoritesRoute = useFavoritesRoute();
  const openSignIn = useSignInRoute();
  const sessionStatus = useSessionStore(selectSessionStatus);
  const resetFavorites = useFavoritesStore((state) => state.reset);

  useEffect(() => {
    if (sessionStatus === 'authenticated') loadFavorites();
    if (sessionStatus === 'anonymous') resetFavorites();
  }, [sessionStatus, resetFavorites]);

  const outlet: MainPageOutlet = {
    onBack: favoritesRoute.close,
    onRetry: () => loadFavorites(),
    onSignIn: openSignIn,
  };

  return {
    outlet,
    isFavoritesOpen: favoritesRoute.isOpen,
    onFavoritesOpenChange: (open: boolean) =>
      open ? favoritesRoute.open() : favoritesRoute.close(),
    onSignIn: openSignIn,
  };
};
