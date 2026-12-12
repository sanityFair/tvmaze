import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import type { BookingOptions, Ticket, TicketPurchase } from '@tvmaze/contracts';
import { randomUUID } from 'node:crypto';

import { FeatureFlagsService } from '../feature-flags/feature-flags.service.js';
import { TvMazeClient } from '../libs/tvmaze/index.js';
import { buildCinemaHalls } from './logic/build-cinema-halls.js';
import { findBookableHall } from './logic/find-bookable-hall.js';
import { isSameTicketSelection } from './logic/is-same-ticket-selection.js';
import { isValidShowId } from './logic/is-valid-show-id.js';

@Injectable()
export class TicketsService {
  private readonly purchases = new Map<string, Ticket[]>();

  constructor(
    private readonly flags: FeatureFlagsService,
    private readonly tvmaze: TvMazeClient,
  ) {}

  private requireBooking(): void {
    if (this.flags.get().ticketBooking !== 'on') {
      throw new ForbiddenException('Ticket booking is closed');
    }
  }

  async options(showId: number): Promise<BookingOptions> {
    this.requireBooking();
    if (!isValidShowId(showId)) throw new BadRequestException('Invalid show');

    const { id, name } = await this.tvmaze.getShow(showId);
    return { show: { id, name }, halls: buildCinemaHalls(new Date()) };
  }

  private findPurchase(email: string, request: TicketPurchase): Ticket | undefined {
    const existing = this.purchases
      .get(email)
      ?.find((ticket) => ticket.attemptId === request.attemptId);
    if (existing && !isSameTicketSelection(existing, request)) {
      throw new ConflictException('This confirmation belongs to another ticket');
    }
    return existing;
  }

  async purchase(email: string, request: TicketPurchase): Promise<Ticket> {
    this.requireBooking();
    const existing = this.findPurchase(email, request);
    if (existing) return existing;

    const { show, halls } = await this.options(request.showId);
    const hall = findBookableHall(halls, request);
    if (!hall) throw new BadRequestException('Choose an available screening and seat');

    // Another request can confirm this attempt while the show is loading.
    this.requireBooking();
    const completed = this.findPurchase(email, request);
    if (completed) return completed;

    const ticket = {
      ...request,
      id: randomUUID(),
      showName: show.name,
      hallName: hall.name,
      purchasedAt: new Date().toISOString(),
    };
    this.purchases.set(email, [...(this.purchases.get(email) ?? []), ticket]);
    return ticket;
  }

  upcoming(email: string): Ticket[] {
    const now = new Date().toISOString();
    return (this.purchases.get(email) ?? [])
      .filter(({ startsAt }) => startsAt > now)
      .sort((left, right) => left.startsAt.localeCompare(right.startsAt));
  }
}
