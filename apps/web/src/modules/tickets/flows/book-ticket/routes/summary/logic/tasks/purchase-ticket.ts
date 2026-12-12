import type { Ticket, TicketPurchase } from '@tvmaze/contracts';

import { track } from '~/libs/analytics';
import { apiRequest, toApiFailure } from '~/libs/api';

export const purchaseTicket = async (purchase: TicketPurchase) => {
  try {
    const ticket = await apiRequest<Ticket>('/tickets', { method: 'POST', body: purchase });
    track({ name: 'ticket.purchased', props: { showName: ticket.showName } });
    return { success: true } as const;
  } catch (reason) {
    return { success: false, error: toApiFailure(reason).message } as const;
  }
};
