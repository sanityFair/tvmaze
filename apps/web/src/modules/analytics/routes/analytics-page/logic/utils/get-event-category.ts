import type { AnalyticsEvent, ClickTarget } from '@tvmaze/contracts';

export const EVENT_CATEGORIES = [
  'navigation',
  'search',
  'filter',
  'pagination',
  'show',
  'favorite',
  'ticket',
  'auth',
  'error',
] as const;

export type EventCategory = (typeof EVENT_CATEGORIES)[number];

const CATEGORY_BY_TARGET: Record<ClickTarget, EventCategory> = {
  'genre-chip': 'filter',
  'decade-chip': 'filter',
  'pagination-page': 'pagination',
  'pagination-next': 'pagination',
  'pagination-previous': 'pagination',
  'search-clear': 'search',
  'card-open-tvmaze': 'show',
  'buy-ticket': 'ticket',
  'header-upcoming': 'navigation',
  'card-favorite': 'favorite',
  'shelf-tape': 'show',
  'shelf-scroll': 'show',
  'header-favorites': 'navigation',
  'header-sign-in': 'auth',
  'header-analytics': 'navigation',
  'log-out': 'auth',
  'continue-as-guest': 'navigation',
  'favorites-back': 'navigation',
  'favorites-retry': 'favorite',
};

export const getEventCategory = (event: AnalyticsEvent): EventCategory => {
  if (event.name === 'ui.clicked') return CATEGORY_BY_TARGET[event.props.target];
  if (event.name === 'page.viewed') return 'navigation';
  if (event.name === 'api.failed') return 'error';

  if (event.name.startsWith('search.')) return 'search';
  if (event.name.startsWith('auth.')) return 'auth';
  if (event.name === 'ticket.purchased') return 'ticket';
  return 'favorite';
};
