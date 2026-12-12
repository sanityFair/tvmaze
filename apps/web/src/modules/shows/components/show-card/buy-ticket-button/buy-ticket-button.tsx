import { TicketIcon } from '@phosphor-icons/react';
import type { ClickTarget } from '@tvmaze/contracts';

import { Button } from '~/ui-kit/button';

export const BuyTicketButton = ({ onClick }: { onClick: () => void }) => (
  <Button
    size="sm"
    onClick={onClick}
    data-track={'buy-ticket' satisfies ClickTarget}
    className="relative z-10 w-fit gap-2 border border-[#a68c63] bg-[#e7c894] text-[#211e19] hover:bg-[#f4dbae]"
  >
    <TicketIcon aria-hidden /> Buy Ticket
  </Button>
);
