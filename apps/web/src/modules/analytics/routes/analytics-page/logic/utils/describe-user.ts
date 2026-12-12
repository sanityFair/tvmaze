import type { AnalyticsUser } from '@tvmaze/contracts';

import { formatDay } from './format-day';

export const describeUser = (user: AnalyticsUser) => ({
  title: user.label,
  subtitle: `${user.kind === 'user' ? 'Signed in' : 'Guest'} · first seen ${formatDay(user.firstSeenAt)}`,
});
