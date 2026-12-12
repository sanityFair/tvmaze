import { useEffect } from 'react';

import { useSessionStatus } from '~/modules/auth/features/session';
import { loadFavorites, resetFavorites } from '~/modules/shows/features/favorites';

import type { MainLayoutOutlet } from '../main-layout.outlet';
import { useFavoritesRoute } from './use-favorites-route';
import { useSignInRoute } from './use-sign-in-route';

export const useMainLayout = () => {
  const favoritesRoute = useFavoritesRoute();
  const openSignIn = useSignInRoute();
  const sessionStatus = useSessionStatus();

  useEffect(() => {
    if (sessionStatus === 'authenticated') loadFavorites();
    if (sessionStatus === 'anonymous') resetFavorites();
  }, [sessionStatus]);

  const outlet: MainLayoutOutlet = {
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
