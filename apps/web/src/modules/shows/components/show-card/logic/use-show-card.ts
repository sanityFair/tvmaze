import type { Show } from '@tvmaze/contracts';
import { useNavigate } from 'react-router';

import { useFeatureFlag } from '~/libs/feature-flags';
import { toggleFavorite, useIsFavorite } from '~/modules/shows/features/favorites';

import { notifyFavoriteChange } from './notify-favorite-change';
import { getYears } from './utils/get-years';

export const useShowCard = (show: Show, onSignIn: () => void) => {
  const navigate = useNavigate();
  const bookingEnabled = useFeatureFlag('ticketBooking') === 'on';
  const isFavorite = useIsFavorite(show.id);
  const design = useFeatureFlag('showCardDesign');
  const rating = show.rating.average;

  return {
    design,
    onBuyTicket: bookingEnabled ? () => navigate('/book/' + show.id) : undefined,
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
