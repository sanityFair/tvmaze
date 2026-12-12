import { ArrowLeftIcon } from '@phosphor-icons/react';
import { Link, Outlet } from 'react-router';

import { CinemaBanner } from '~/modules/tickets/components/cinema-banner/cinema-banner';
import { TicketProblem } from '~/modules/tickets/components/ticket-problem/ticket-problem';

import { useBooking } from './logic/use-booking';

export const Booking = () => {
  const page = useBooking();
  return (
    <section className="grid gap-6 px-4 py-6 sm:px-8">
      <Link to="/" className="inline-flex w-fit items-center gap-2 text-sm">
        <ArrowLeftIcon aria-hidden /> Back to search
      </Link>
      {page.outlet ? (
        <>
          <CinemaBanner title={page.outlet.showName} label="Box office" />
          <ol aria-label="Booking progress" className="grid grid-cols-4 gap-2">
            {page.steps.map((item) => (
              <li
                key={item.key}
                aria-current={item.active ? 'step' : undefined}
                className="border-t-2 border-white/15 pt-2 text-xs text-muted-foreground aria-[current=step]:border-[#dbaf71] aria-[current=step]:text-[#f2cc90]"
              >
                {item.href ? (
                  <Link to={item.href} className="block underline underline-offset-4">
                    {item.label}
                  </Link>
                ) : (
                  <span>{item.label}</span>
                )}
              </li>
            ))}
          </ol>
          <Outlet context={page.outlet} />
        </>
      ) : (
        <TicketProblem message={page.error} onRetry={page.retry} />
      )}
    </section>
  );
};
