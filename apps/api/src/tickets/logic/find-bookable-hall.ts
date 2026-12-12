import type { CinemaHall, TicketPurchase } from '@tvmaze/contracts';

export const findBookableHall = (
  halls: CinemaHall[],
  { hallId, startsAt, seat }: TicketPurchase,
): CinemaHall | undefined => {
  const hall = halls.find(({ id }) => id === hallId);
  if (!hall || !hall.sessions.includes(startsAt)) return undefined;

  const seatIsAvailable = hall.rows.some(({ seats }) =>
    seats.some(({ id, available }) => id === seat && available),
  );
  return seatIsAvailable ? hall : undefined;
};
