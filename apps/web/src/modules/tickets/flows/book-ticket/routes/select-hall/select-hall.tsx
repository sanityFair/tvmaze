import { ArrowRightIcon, FilmStripIcon } from '@phosphor-icons/react';
import { useOutletContext } from 'react-router';

import type { BookingOutlet } from '~/modules/tickets/flows/book-ticket/routes/booking/booking.outlet';

export const SelectHall = () => {
  const { halls, chooseHall } = useOutletContext<BookingOutlet>();
  return (
    <section>
      <h2 className="mb-4 font-heading text-2xl font-semibold">Choose a cinema hall</h2>
      <ul className="grid gap-3">
        {halls.map((hall) => (
          <li key={hall.id}>
            <button
              onClick={() => chooseHall(hall.id)}
              className="flex w-full items-center gap-4 rounded-xl border border-border bg-surface p-4 text-left hover:border-[#be9a64] focus-visible:outline-2 focus-visible:outline-ring"
            >
              <FilmStripIcon aria-hidden className="size-7 text-rating" />
              <span className="flex-1">
                <strong className="block font-heading text-xl">{hall.name}</strong>
                <span className="text-xs text-muted-foreground">{hall.format}</span>
              </span>
              <ArrowRightIcon aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};
