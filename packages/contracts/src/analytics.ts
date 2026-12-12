import type { FeatureFlags } from './feature-flags.js';

export type PageName = 'search' | 'favorites' | 'login';

export type ClickTarget =
  | 'genre-chip'
  | 'decade-chip'
  | 'pagination-page'
  | 'pagination-next'
  | 'pagination-previous'
  | 'search-clear'
  | 'card-open-tvmaze'
  | 'buy-ticket'
  | 'header-upcoming'
  | 'card-favorite'
  | 'shelf-tape'
  | 'shelf-scroll'
  | 'header-favorites'
  | 'header-sign-in'
  | 'header-analytics'
  | 'log-out'
  | 'continue-as-guest'
  | 'favorites-back'
  | 'favorites-retry';

type NoProps = Record<string, never>;
type FavoriteProps = { showId: number; showName: string };

export type TrackedEvent =
  | { name: 'page.viewed'; props: { page: PageName } }
  | {
      name: 'search.performed';
      props: { query: string; genre: string | null; page: number; total: number };
    }
  | { name: 'search.failed'; props: { query: string; reason: string } }
  | { name: 'auth.signed-in'; props: NoProps }
  | { name: 'auth.signed-out'; props: NoProps }
  | { name: 'auth.session-restored'; props: NoProps }
  | { name: 'auth.session-expired'; props: NoProps }
  | { name: 'auth.sign-in-failed'; props: { reason: 'invalid-email' | 'failed' } }
  | { name: 'ticket.purchased'; props: { showName: string } }
  | { name: 'favorite.added'; props: FavoriteProps }
  | { name: 'favorite.removed'; props: FavoriteProps }
  | { name: 'favorite.reverted'; props: FavoriteProps }
  | { name: 'favorite.sign-in-required'; props: { showName: string } }
  | { name: 'api.failed'; props: { path: string; status: number | null } }
  | { name: 'ui.clicked'; props: { target: ClickTarget; value: string | null } };

export type AnalyticsEventName = TrackedEvent['name'];

export type EventContext = {
  id: string;
  visitorId: string;
  sessionId: string;
  path: string;
  occurredAt: string;
  flags: FeatureFlags;
  viewport: 'mobile' | 'desktop';
};

export type TrackEventPayload = TrackedEvent & EventContext;

export type TrackEventsRequest = {
  events: TrackEventPayload[];
};

export type AnalyticsEvent = TrackEventPayload & {
  userEmail: string | null;
};

export type AnalyticsUser = {
  id: string;
  kind: 'user' | 'anonymous';
  label: string;
  eventCount: number;
  firstSeenAt: string;
  lastSeenAt: string;
};

export type AnalyticsOverview = {
  stats: { users: number; anonymous: number; events: number };
  users: AnalyticsUser[];
};
