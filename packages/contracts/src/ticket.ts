export type CinemaHall = {
  id: string;
  name: string;
  format: string;
  sessions: string[];
  rows: { label: string; seats: { id: string; available: boolean }[] }[];
};

export type BookingOptions = { show: { id: number; name: string }; halls: CinemaHall[] };

export type TicketPurchase = {
  attemptId: string;
  showId: number;
  hallId: string;
  startsAt: string;
  seat: string;
};

export type Ticket = TicketPurchase & {
  id: string;
  showName: string;
  hallName: string;
  purchasedAt: string;
};
