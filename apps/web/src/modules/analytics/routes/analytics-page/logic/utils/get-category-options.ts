import { EVENT_CATEGORIES, type EventCategory } from './get-event-category';

export const ALL_CATEGORIES = 'all';

const CATEGORY_LABELS: Record<EventCategory, string> = {
  navigation: 'Navigation',
  search: 'Search',
  filter: 'Filters',
  pagination: 'Pagination',
  show: 'Shows',
  favorite: 'Favorites',
  ticket: 'Tickets',
  auth: 'Account',
  error: 'Errors',
};

export const getCategoryOptions = () => [
  { value: ALL_CATEGORIES, label: 'All events' },
  ...EVENT_CATEGORIES.map((category) => ({ value: category, label: CATEGORY_LABELS[category] })),
];
