import type { Show } from '@tvmaze/contracts';

import { selectIsFavorite, useFavoritesStore } from '~/app/main-page/stores/favorites.store';
import { useFeatureFlag } from '~/libs/feature-flags';

import { notifyFavoriteChange } from './notify-favorite-change';
import { toggleFavorite } from './tasks/toggle-favorite';
import { getYears } from './utils/get-years';

export const useShowCard = (show: Show, onSignIn: () => void) => {
  const isFavorite = useFavoritesStore(selectIsFavorite(show.id));
  const design = useFeatureFlag('showCardDesign');
  const rating = show.rating.average;

  return {
    design,
    title: show.name,
    url: show.url,
    posterUrl: show.image?.medium ?? null,
    years: getYears(show),
    genres: show.genres,
    hasGenres: show.genres.length > 0,
    rating: rating === null ? null : rating.toFixed(1),
    ratingLabel: rating === null ? null : `Rated ${rating.toFixed(1)} out of 10`,
    summary: show.summary ?? 'No summary yet.',
    hasSummary: show.summary !== null,
    isFavorite,
    favoriteLabel: `Favorite ${show.name}`,
    onToggleFavorite: () => {
      toggleFavorite({ show }).then((result) => {
        if (result === 'sign-in-required') onSignIn();
        else notifyFavoriteChange(show, result);
      });
    },
  };
};
