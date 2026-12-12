import { ArrowLeftIcon } from '@phosphor-icons/react';
import { Link, useLoaderData, useRevalidator } from 'react-router';

import { CinemaBanner } from '~/modules/tickets/components/cinema-banner/cinema-banner';
import { TicketProblem } from '~/modules/tickets/components/ticket-problem/ticket-problem';
import { TicketStub } from '~/modules/tickets/components/ticket-stub/ticket-stub';

import type { loadUpcoming } from './logic/loaders/load-upcoming';

export const Upcoming = () => {
  const data = useLoaderData<typeof loadUpcoming>();
  const { revalidate } = useRevalidator();
  const { tickets } = data;

  return (
    <section className="grid gap-5 px-4 py-6 sm:px-8">
      <Link to="/" className="inline-flex w-fit items-center gap-2 text-sm">
        <ArrowLeftIcon /> Back to search
      </Link>
      <CinemaBanner title="Upcoming shows" label="Your tickets" />
      {tickets === undefined && <TicketProblem message={data.error} onRetry={revalidate} />}
      {tickets?.length === 0 && (
        <div className="rounded-xl border border-border p-5">
          <h2 className="font-heading text-xl">No upcoming tickets</h2>
          <Link className="mt-2 inline-block text-sm underline" to="/">
            Find a show
          </Link>
        </div>
      )}
      {tickets && tickets.length > 0 && (
        <ul className="grid gap-3">
          {tickets.map((ticket) => (
            <li key={ticket.id}>
              <TicketStub
                show={ticket.showName}
                hall={ticket.hallName}
                time={ticket.startsAt}
                seat={ticket.seat}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
