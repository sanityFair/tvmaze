import { formatDay } from './format-day';
import { formatEventTime } from './format-event-time';
import type { EventSession } from './group-events-by-session';

const toMinutes = (isoDate: string) => formatEventTime(isoDate).slice(0, 5);

export const describeSession = ({ events }: EventSession): string => {
  const first = events[0];
  const last = events.at(-1) ?? first;
  const range = `${formatDay(first.occurredAt)}, ${toMinutes(first.occurredAt)}–${toMinutes(last.occurredAt)}`;
  return `${range} · ${first.viewport} · ${first.flags.showCardDesign} cards`;
};
