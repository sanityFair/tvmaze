import type { AnalyticsEventName, ClickTarget, PageName, TrackedEvent } from '@tvmaze/contracts';

export type FieldRule = 'string' | 'number' | 'string?' | 'number?' | readonly string[];

type PropsOf<Name extends AnalyticsEventName> = Extract<TrackedEvent, { name: Name }>['props'];

type EventSchema = {
  readonly [Name in AnalyticsEventName]: { readonly [Key in keyof PropsOf<Name>]-?: FieldRule };
};

const PAGE_NAMES: Record<PageName, true> = { search: true, favorites: true, login: true };

const CLICK_TARGETS: Record<ClickTarget, true> = {
  'buy-ticket': true,
  'header-upcoming': true,
  'genre-chip': true,
  'decade-chip': true,
  'pagination-page': true,
  'pagination-next': true,
  'pagination-previous': true,
  'search-clear': true,
  'card-open-tvmaze': true,
  'card-favorite': true,
  'shelf-tape': true,
  'shelf-scroll': true,
  'header-favorites': true,
  'header-sign-in': true,
  'header-analytics': true,
  'log-out': true,
  'continue-as-guest': true,
  'favorites-back': true,
  'favorites-retry': true,
};

const FAVORITE_PROPS = { showId: 'number', showName: 'string' } as const;

export const EVENT_SCHEMA: EventSchema = {
  'page.viewed': { page: Object.keys(PAGE_NAMES) },
  'search.performed': { query: 'string', genre: 'string?', page: 'number', total: 'number' },
  'search.failed': { query: 'string', reason: 'string' },
  'auth.signed-in': {},
  'auth.signed-out': {},
  'auth.session-restored': {},
  'auth.session-expired': {},
  'auth.sign-in-failed': { reason: ['invalid-email', 'failed'] },
  'ticket.purchased': { showName: 'string' },
  'favorite.added': FAVORITE_PROPS,
  'favorite.removed': FAVORITE_PROPS,
  'favorite.reverted': FAVORITE_PROPS,
  'favorite.sign-in-required': { showName: 'string' },
  'api.failed': { path: 'string', status: 'number?' },
  'ui.clicked': { target: Object.keys(CLICK_TARGETS), value: 'string?' },
};

export const isEventName = (name: unknown): name is AnalyticsEventName =>
  typeof name === 'string' && Object.hasOwn(EVENT_SCHEMA, name);
