import type { Ticket } from '@tvmaze/contracts';
import type { LoaderFunctionArgs } from 'react-router';

import { apiRequest, toApiFailure } from '~/libs/api';

export const loadUpcoming = async ({ request }: LoaderFunctionArgs) => {
  try {
    const tickets = await apiRequest<Ticket[]>('/tickets/upcoming', { signal: request.signal });
    return { tickets } as const;
  } catch (reason) {
    return { error: toApiFailure(reason).message } as const;
  }
};
