import type { AnalyticsUser } from '@tvmaze/contracts';

import { formatCount } from '~/libs/plural';

const toUserItem = (user: AnalyticsUser, selectedId: string | null) => ({
  id: user.id,
  label: user.label,
  initial: user.label.charAt(0).toUpperCase(),
  isAnonymous: user.kind === 'anonymous',
  eventCountLabel: formatCount(user.eventCount, { one: 'event', other: 'events' }),
  isSelected: user.id === selectedId,
});

export type UserItem = ReturnType<typeof toUserItem>;

export const buildUserList = (users: AnalyticsUser[], selectedId: string | null) => ({
  signedIn: users.filter(({ kind }) => kind === 'user').map((user) => toUserItem(user, selectedId)),
  anonymous: users
    .filter(({ kind }) => kind === 'anonymous')
    .map((user) => toUserItem(user, selectedId)),
});
