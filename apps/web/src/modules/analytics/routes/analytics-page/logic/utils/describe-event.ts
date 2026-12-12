import type { AnalyticsEvent } from '@tvmaze/contracts';

import { formatCount } from '~/libs/plural';

import { describeClick } from './describe-click';

export type EventDescription = { title: string; detail: string };

const PAGE_TITLES = { search: 'Search', favorites: 'Favorites', login: 'Sign in' };

const showCount = (count: number) => formatCount(count, { one: 'show', other: 'shows' });

export const describeEvent = (event: AnalyticsEvent): EventDescription => {
  switch (event.name) {
    case 'page.viewed':
      return { title: `Opened ${PAGE_TITLES[event.props.page]}`, detail: event.path };
    case 'search.performed': {
      const { query, genre, page, total } = event.props;
      const scope = genre ? ` in ${genre}` : '';
      return { title: `Searched “${query}”${scope}`, detail: `${showCount(total)} · page ${page}` };
    }
    case 'search.failed':
      return { title: `Search for “${event.props.query}” failed`, detail: event.props.reason };
    case 'auth.signed-in':
      return { title: 'Signed in', detail: 'Email sign-in' };
    case 'auth.signed-out':
      return { title: 'Signed out', detail: 'Log out' };
    case 'auth.session-restored':
      return { title: 'Came back signed in', detail: 'Session restored' };
    case 'auth.session-expired':
      return { title: 'Session expired', detail: 'Signed out by the server' };
    case 'auth.sign-in-failed':
      return { title: 'Sign-in failed', detail: event.props.reason };
    case 'ticket.purchased':
      return { title: 'Purchased a ticket', detail: event.props.showName };
    case 'favorite.added':
      return { title: 'Added to favorites', detail: event.props.showName };
    case 'favorite.removed':
      return { title: 'Removed from favorites', detail: event.props.showName };
    case 'favorite.reverted':
      return { title: 'Favorite change failed', detail: event.props.showName };
    case 'favorite.sign-in-required':
      return { title: 'Asked to sign in', detail: `To favorite ${event.props.showName}` };
    case 'api.failed':
      return {
        title: 'Request failed',
        detail: `${event.props.status ?? 'offline'} · ${event.props.path}`,
      };
    case 'ui.clicked':
      return describeClick(event.props.target, event.props.value, event.path);
  }
};
