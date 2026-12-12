import type { EventCategory } from './get-event-category';

export const toAnalyticsParams = ({
  user,
  category,
}: {
  user: string | null;
  category: EventCategory | null;
}): URLSearchParams => {
  const params = new URLSearchParams();
  if (user) params.set('user', user);
  if (category) params.set('category', category);
  return params;
};
