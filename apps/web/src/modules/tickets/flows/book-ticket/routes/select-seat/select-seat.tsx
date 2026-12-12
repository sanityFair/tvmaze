import { useOutletContext } from 'react-router';

import type { BookingOutlet } from '~/modules/tickets/flows/book-ticket/routes/booking/booking.outlet';
import { formatScreening } from '~/modules/tickets/utils/format-screening';
import { Button } from '~/ui-kit/button';

import { SeatMap } from './seat-map/seat-map';

export const SelectSeat = () => {
  const { hall, time, seat, chooseSeat, review } = useOutletContext<BookingOutlet>();
  if (!hall || !time) return null;
  return (
    <section>
      <h2 className="font-heading text-2xl font-semibold">Choose your seat</h2>
      <p className="mt-1 mb-4 text-sm text-muted-foreground">
        {hall.name} · {formatScreening(time)}
      </p>
      <SeatMap rows={hall.rows} selected={seat} onChoose={chooseSeat} />
      <div className="mt-5 flex items-center justify-between gap-2">
        <p aria-live="polite" className="text-sm">
          {seat ? 'Seat ' + seat : 'Select an available seat'}
        </p>
        <Button disabled={!seat} onClick={review} size="lg">
          Review ticket
        </Button>
      </div>
    </section>
  );
};
