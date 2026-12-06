import type { Show } from '@tvmaze/contracts';

import { useFavoritesStore } from '~/app/main-page/stores/favorites.store';
import { track } from '~/libs/analytics';
import { apiRequest, toApiFailure } from '~/libs/api';
import { useSessionStore } from '~/stores/session.store';

export type FavoriteChange = 'added' | 'removed';

export type ToggleFavoriteResult = FavoriteChange | 'sign-in-required' | null;

const pendingShowIds = new Set<number>();

const withShow = (shows: Show[], show: Show): Show[] =>
  shows.some(({ id }) => id === show.id) ? shows : [show, ...shows];

const withoutShow = (shows: Show[], showId: number): Show[] =>
  shows.filter(({ id }) => id !== showId);

const markFavorite = (show: Show, isFavorite: boolean) => {
  const favorites = useFavoritesStore.getState();
  const shows = isFavorite
    ? withShow(favorites.shows, show)
    : withoutShow(favorites.shows, show.id);
  favorites.setShows({ shows });
};

export const toggleFavorite = async ({ show }: { show: Show }): Promise<ToggleFavoriteResult> => {
  const isSignedIn = useSessionStore.getState().status === 'authenticated';
  if (!isSignedIn) {
    track({ name: 'favorite.sign-in-required', props: { showName: show.name } });
    return 'sign-in-required';
  }
  if (pendingShowIds.has(show.id)) return null;

  const wasFavorite = useFavoritesStore.getState().shows.some(({ id }) => id === show.id);
  const props = { showId: show.id, showName: show.name };
  pendingShowIds.add(show.id);
  markFavorite(show, !wasFavorite);

  try {
    if (wasFavorite) await apiRequest<void>(`/favorites/${show.id}`, { method: 'DELETE' });
    else await apiRequest<Show>(`/favorites/${show.id}`, { method: 'PUT' });
    track({ name: wasFavorite ? 'favorite.removed' : 'favorite.added', props });
    return wasFavorite ? 'removed' : 'added';
  } catch (reason) {
    markFavorite(show, wasFavorite);
    track({ name: 'favorite.reverted', props });
    const isSessionExpired = toApiFailure(reason).kind === 'unauthorized';
    return isSessionExpired ? 'sign-in-required' : null;
  } finally {
    pendingShowIds.delete(show.id);
  }
};
