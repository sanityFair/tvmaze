import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router';

import type { MainPageOutlet } from '~/app/main-page/main-page.outlet';
import {
  selectFavoriteShows,
  selectFavoritesStatus,
  useFavoritesStore,
} from '~/app/main-page/stores/favorites.store';
import { formatCount } from '~/libs/plural';

import { useRetainedShows } from './use-retained-shows';
import { collectDecades } from './utils/collect-decades';
import { collectRemovedShowIds } from './utils/collect-removed-show-ids';
import { filterShowsByDecade } from './utils/filter-shows-by-decade';
import { findSelectedShow } from './utils/find-selected-show';
import { getFavoritePageStatus } from './utils/get-favorite-page-status';

export const useFavoritePage = () => {
  const { onBack, onRetry, onSignIn } = useOutletContext<MainPageOutlet>();
  const favoriteShows = useFavoritesStore(selectFavoriteShows);
  const loadStatus = useFavoritesStore(selectFavoritesStatus);
  const shows = useRetainedShows(favoriteShows);
  const [requestedDecade, setDecade] = useState<string | null>(null);
  const [requestedShowId, setSelectedShowId] = useState<number | null>(null);

  const removedShowIds = useMemo(
    () => collectRemovedShowIds(shows, favoriteShows),
    [shows, favoriteShows],
  );
  const decades = useMemo(() => collectDecades(shows), [shows]);
  const isDecadeAvailable = requestedDecade !== null && decades.includes(requestedDecade);
  const decade = isDecadeAvailable ? requestedDecade : null;
  const visibleShows = useMemo(() => filterShowsByDecade(shows, decade), [shows, decade]);
  const selectedShow = findSelectedShow(visibleShows, requestedShowId);

  const count = favoriteShows.length;

  return {
    status: getFavoritePageStatus(loadStatus, shows.length),
    countLabel: formatCount(count, { one: 'tape', other: 'tapes' }),
    decades,
    selectedDecade: decade,
    onDecadeChange: setDecade,
    shows: visibleShows,
    removedShowIds,
    selectedShow,
    onSelectShow: setSelectedShowId,
    onBack,
    onRetry,
    onSignIn,
  };
};
