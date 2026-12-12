import {
  Body,
  Controller,
  Get,
  Header,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import type { BookingOptions, Ticket } from '@tvmaze/contracts';

import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { parseTicketPurchase } from './logic/parse-ticket-purchase.js';
import { TicketsService } from './tickets.service.js';

@Controller()
@UseGuards(AuthGuard)
export class TicketsController {
  constructor(private readonly tickets: TicketsService) {}

  @Get('shows/:showId/booking-options')
  options(@Param('showId', ParseIntPipe) showId: number): Promise<BookingOptions> {
    return this.tickets.options(showId);
  }

  @Post('tickets')
  purchase(@CurrentUser() email: string, @Body() body: unknown): Promise<Ticket> {
    return this.tickets.purchase(email, parseTicketPurchase(body));
  }

  @Get('tickets/upcoming')
  @Header('Cache-Control', 'private, no-store')
  upcoming(@CurrentUser() email: string): Ticket[] {
    return this.tickets.upcoming(email);
  }
}
