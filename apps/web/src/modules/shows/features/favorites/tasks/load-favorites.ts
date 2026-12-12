import type { Show } from '@tvmaze/contracts';

import { apiRequest } from '~/libs/api';
import { getSessionEmail } from '~/modules/auth/features/session';

import { useFavoritesStore } from '../stores/favorites.store';

export const loadFavorites = async (): Promise<void> => {
  const favorites = useFavoritesStore.getState();
  if (favorites.status === 'loading') return;

  const requestedFor = getSessionEmail();
  favorites.setStatus({ status: 'loading' });

  try {
    const shows = await apiRequest<Show[]>('/favorites');
    const isSameUser = getSessionEmail() === requestedFor;
    if (!isSameUser) return;

    favorites.setShows({ shows });
    favorites.setStatus({ status: 'ready' });
  } catch {
    const isSameUser = getSessionEmail() === requestedFor;
    if (isSameUser) favorites.setStatus({ status: 'error' });
  }
};
