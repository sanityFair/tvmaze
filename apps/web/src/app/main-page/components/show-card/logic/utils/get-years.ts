import type { Show } from '@tvmaze/contracts';

export const getYears = ({ premiered, ended }: Show): string | null => {
  const start = premiered?.slice(0, 4);
  const end = ended?.slice(0, 4);

  if (!start) return null;
  if (!end) return `${start}–present`;
  return start === end ? start : `${start}–${end}`;
};
