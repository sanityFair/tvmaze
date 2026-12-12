import type { RouteObject } from 'react-router';

import { confirmTicket } from './logic/actions/confirm-ticket';
import { Summary } from './summary';

export const summaryRoute: RouteObject = {
  path: 'summary',
  Component: Summary,
  action: confirmTicket,
};
