import { TicketIcon } from '@phosphor-icons/react';

import { formatScreening } from '~/modules/tickets/utils/format-screening';

type TicketStubProps = { show: string; hall: string; time: string; seat: string };

export const TicketStub = ({ show, hall, time, seat }: TicketStubProps) => (
  <article className="flex overflow-hidden rounded-xl border border-[#c6af87] bg-[#e8dec9] text-[#242620]">
    <div className="min-w-0 flex-1 p-4 sm:p-5">
      <h3 className="mb-3 font-heading text-xl leading-tight font-bold sm:text-2xl">{show}</h3>
      <dl className="grid gap-2 text-sm">
        <div>
          <dt className="text-xs text-[#575548]">Cinema hall</dt>
          <dd>{hall}</dd>
        </div>
        <div>
          <dt className="text-xs text-[#575548]">Screening</dt>
          <dd>
            <time dateTime={time}>{formatScreening(time)}</time>
          </dd>
        </div>
      </dl>
    </div>
    <div className="flex w-20 shrink-0 flex-col items-center justify-center gap-1 border-l border-dashed border-[#8d826e] bg-[#d9ccb3] sm:w-28">
      <TicketIcon aria-hidden className="mb-1 size-5" />
      <span className="text-xs">Seat</span>
      <strong className="font-heading text-3xl">{seat}</strong>
    </div>
  </article>
);
