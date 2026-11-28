import { useLocation, useNavigate } from 'react-router';

type FavoritesRouteState = { openedInApp?: boolean } | null;

export const useFavoritesRoute = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isOpen = location.pathname === '/favorites';

  const open = () => {
    if (isOpen) return;
    navigate('/favorites', { state: { openedInApp: true } });
  };

  const close = () => {
    if (!isOpen) return;

    const wasOpenedInApp = (location.state as FavoritesRouteState)?.openedInApp === true;
    if (wasOpenedInApp) {
      navigate(-1);
      return;
    }

    navigate('/', { replace: true });
  };

  return { isOpen, open, close };
};
