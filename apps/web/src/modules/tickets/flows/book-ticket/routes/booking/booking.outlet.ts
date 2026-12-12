import type { CinemaHall } from '@tvmaze/contracts';

export type BookingOutlet = {
  showName: string;
  halls: CinemaHall[];
  hall?: CinemaHall;
  time?: string;
  seat?: string;
  chooseHall: (id: string) => void;
  chooseTime: (iso: string) => void;
  chooseSeat: (id: string) => void;
  review: () => void;
};
