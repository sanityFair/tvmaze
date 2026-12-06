import type { AnalyticsUser } from '@tvmaze/contracts';
import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { useAnalyticsOverview } from './use-analytics-overview';
import { useUserEvents } from './use-user-events';
import { buildTimeline } from './utils/build-timeline';
import { buildUserList } from './utils/build-user-list';
import { describeUser } from './utils/describe-user';
import { filterEventsByCategory } from './utils/filter-events-by-category';
import { ALL_CATEGORIES, getCategoryOptions } from './utils/get-category-options';
import { parseCategory } from './utils/parse-category';
import { toAnalyticsParams } from './utils/to-analytics-params';

const NO_STATS = { users: 0, anonymous: 0, events: 0 };
const NO_USERS: AnalyticsUser[] = [];
const CATEGORY_OPTIONS = getCategoryOptions();

export const useAnalyticsPage = () => {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const overview = useAnalyticsOverview();

  const users = overview.overview?.users ?? NO_USERS;
  const requestedUserId = params.get('user');
  const selectedUser = users.find(({ id }) => id === requestedUserId) ?? users[0] ?? null;
  const selectedUserId = selectedUser?.id ?? null;
  const category = parseCategory(params.get('category'));
  const userEvents = useUserEvents(selectedUserId, overview.version);

  const userList = useMemo(() => buildUserList(users, selectedUserId), [users, selectedUserId]);
  const sessions = useMemo(
    () => buildTimeline(filterEventsByCategory(userEvents.events, category)),
    [userEvents.events, category],
  );

  const isEmpty = overview.status === 'ready' && users.length === 0;

  return {
    status: isEmpty ? ('empty' as const) : overview.status,
    stats: overview.overview?.stats ?? NO_STATS,
    signedInUsers: userList.signedIn,
    anonymousUsers: userList.anonymous,
    selectedUser: selectedUser ? describeUser(selectedUser) : null,
    categoryOptions: CATEGORY_OPTIONS,
    categoryValue: category ?? ALL_CATEGORIES,
    sessions,
    isEventsLoading: userEvents.isLoading,
    isEventsFailed: userEvents.isFailed,
    onSelectUser: (user: string) => setParams(toAnalyticsParams({ user, category })),
    onCategoryChange: (value: string | null) =>
      setParams(toAnalyticsParams({ user: selectedUserId, category: parseCategory(value) })),
    onRefresh: overview.refresh,
    onBack: () => navigate('/'),
  };
};
