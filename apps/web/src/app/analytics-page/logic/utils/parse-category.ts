import { EVENT_CATEGORIES, type EventCategory } from './get-event-category';

export const parseCategory = (value: string | null): EventCategory | null =>
  EVENT_CATEGORIES.find((category) => category === value) ?? null;
