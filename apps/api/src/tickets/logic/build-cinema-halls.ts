import type { CinemaHall } from '@tvmaze/contracts';

const HALLS = [
  {
    id: 'grand',
    name: 'The Grand',
    format: '70 mm · Wide screen',
    hours: [15, 19],
    taken: ['A2', 'B4', 'C3', 'D5'],
  },
  {
    id: 'studio',
    name: 'Studio Two',
    format: '35 mm · Stereo',
    hours: [14, 18],
    taken: ['A5', 'B1', 'C4'],
  },
  {
    id: 'noir',
    name: 'The Noir Room',
    format: 'Digital · Surround',
    hours: [17, 21],
    taken: ['A1', 'B5', 'D3'],
  },
];

const upcomingSessions = (hours: number[], now: Date): string[] => {
  const sessions: string[] = [];
  for (const offset of [0, 1, 2]) {
    for (const hour of hours) {
      const date = new Date(now);
      date.setUTCDate(date.getUTCDate() + offset);
      date.setUTCHours(hour, 0, 0, 0);
      if (date > now) sessions.push(date.toISOString());
    }
  }
  return sessions;
};

const buildSeatRows = (taken: string[]): CinemaHall['rows'] =>
  ['A', 'B', 'C', 'D'].map((label) => ({
    label,
    seats: [1, 2, 3, 4, 5, 6].map((number) => {
      const id = `${label}${number}`;
      return { id, available: !taken.includes(id) };
    }),
  }));

export const buildCinemaHalls = (now: Date): CinemaHall[] =>
  HALLS.map(({ id, name, format, hours, taken }) => ({
    id,
    name,
    format,
    sessions: upcomingSessions(hours, now),
    rows: buildSeatRows(taken),
  }));
