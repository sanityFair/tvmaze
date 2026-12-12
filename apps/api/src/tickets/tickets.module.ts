import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module.js';
import { FeatureFlagsModule } from '../feature-flags/feature-flags.module.js';
import { TvMazeModule } from '../libs/tvmaze/index.js';
import { TicketsController } from './tickets.controller.js';
import { TicketsService } from './tickets.service.js';

@Module({
  imports: [AuthModule, FeatureFlagsModule, TvMazeModule],
  controllers: [TicketsController],
  providers: [TicketsService],
})
export class TicketsModule {}
