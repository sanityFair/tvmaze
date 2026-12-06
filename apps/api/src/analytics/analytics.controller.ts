import { Body, Controller, Get, Header, HttpCode, Param, Post, Req } from '@nestjs/common';
import type { AnalyticsEvent, AnalyticsOverview } from '@tvmaze/contracts';
import type { IncomingMessage } from 'node:http';

import { readOptionalUser } from '../auth/logic/read-optional-user.js';
import { AnalyticsService } from './analytics.service.js';
import { parseTrackEvents } from './logic/parse-track-events.js';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}

  @Post('events')
  @HttpCode(204)
  collect(@Body() body: unknown, @Req() request: IncomingMessage): void {
    this.analytics.record(parseTrackEvents(body), readOptionalUser(request));
  }

  @Get('overview')
  @Header('Cache-Control', 'no-store')
  overview(): AnalyticsOverview {
    return this.analytics.overview();
  }

  @Get('users/:id/events')
  @Header('Cache-Control', 'no-store')
  events(@Param('id') id: string): AnalyticsEvent[] {
    return this.analytics.eventsOf(id);
  }
}
