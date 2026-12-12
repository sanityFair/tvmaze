import { Form, useActionData, useNavigation, useOutletContext } from 'react-router';

import { TicketStub } from '~/modules/tickets/components/ticket-stub/ticket-stub';
import type { BookingOutlet } from '~/modules/tickets/flows/book-ticket/routes/booking/booking.outlet';
import { Button } from '~/ui-kit/button';

import type { confirmTicket } from './logic/actions/confirm-ticket';

export const Summary = () => {
  const { showName, hall, time, seat } = useOutletContext<BookingOutlet>();
  const result = useActionData<typeof confirmTicket>();
  const navigation = useNavigation();
  if (!hall || !time || !seat) return null;
  return (
    <section className="grid gap-4">
      <h2 className="font-heading text-2xl font-semibold">Booking summary</h2>
      <TicketStub show={showName} hall={hall.name} time={time} seat={seat} />
      {result?.error && (
        <p role="alert" className="text-sm text-destructive">
          {result.error}
        </p>
      )}
      <Form method="post" className="justify-self-end">
        <Button type="submit" size="lg" disabled={navigation.state !== 'idle'}>
          {navigation.state === 'submitting' ? 'Confirming…' : 'Confirm purchase'}
        </Button>
      </Form>
    </section>
  );
};
