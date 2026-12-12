import { useOutletContext } from 'react-router';

import type { BookingOutlet } from '~/modules/tickets/flows/book-ticket/routes/booking/booking.outlet';
import { formatScreeningDay, formatScreeningTime } from '~/modules/tickets/utils/format-screening';

export const SelectSession = () => {
  const { hall, chooseTime } = useOutletContext<BookingOutlet>();
  if (!hall) return null;
  return (
    <section>
      <h2 className="font-heading text-2xl font-semibold">Choose a screening</h2>
      <p className="mt-1 mb-5 text-sm text-muted-foreground">{hall.name} · Times in UTC</p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {hall.sessions.map((iso) => (
          <li key={iso}>
            <button
              onClick={() => chooseTime(iso)}
              className="grid w-full gap-1 rounded-xl border border-border bg-surface p-4 text-left hover:border-[#be9a64]"
            >
              <span className="text-xs text-muted-foreground">{formatScreeningDay(iso)}</span>
              <strong className="font-heading text-2xl">{formatScreeningTime(iso)}</strong>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};
