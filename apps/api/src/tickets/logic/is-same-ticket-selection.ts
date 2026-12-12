import type { TicketPurchase } from '@tvmaze/contracts';

export const isSameTicketSelection = (previous: TicketPurchase, current: TicketPurchase): boolean =>
  previous.showId === current.showId &&
  previous.hallId === current.hallId &&
  previous.startsAt === current.startsAt &&
  previous.seat === current.seat;
