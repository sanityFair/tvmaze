import type { ClickTarget } from '@tvmaze/contracts';

const CLICK_TITLES: Record<ClickTarget, string> = {
  'genre-chip': 'Picked a genre',
  'decade-chip': 'Picked a decade',
  'pagination-page': 'Opened a results page',
  'pagination-next': 'Went to the next page',
  'pagination-previous': 'Went to the previous page',
  'search-clear': 'Cleared the search',
  'card-open-tvmaze': 'Opened a show on TVMaze',
  'buy-ticket': 'Opened the box office',
  'header-upcoming': 'Opened upcoming shows',
  'card-favorite': 'Tapped the heart',
  'shelf-tape': 'Picked a tape on the shelf',
  'shelf-scroll': 'Scrolled the shelf',
  'header-favorites': 'Toggled favorites',
  'header-sign-in': 'Tapped sign in',
  'header-analytics': 'Opened analytics',
  'log-out': 'Tapped log out',
  'continue-as-guest': 'Continued as a guest',
  'favorites-back': 'Left favorites',
  'favorites-retry': 'Retried loading favorites',
};

export const describeClick = (
  target: ClickTarget,
  value: string | null,
  path: string,
): { title: string; detail: string } => ({
  title: CLICK_TITLES[target],
  detail: value ?? path,
});
