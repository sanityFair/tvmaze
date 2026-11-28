import { Controller, Get, Header, type MessageEvent, Param, Query, Sse } from '@nestjs/common';
import type { FeatureFlags } from '@tvmaze/contracts';
import { interval, map, merge, type Observable } from 'rxjs';

import { FeatureFlagsService } from './feature-flags.service.js';
import { parseFlagName, parseFlagValue } from './logic/parse-flag-update.js';

const HEARTBEAT_MS = 25_000;

@Controller('feature-flags')
export class FeatureFlagsController {
  constructor(private readonly featureFlags: FeatureFlagsService) {}

  @Get()
  @Header('Cache-Control', 'no-store')
  list(): FeatureFlags {
    return this.featureFlags.get();
  }

  @Sse('stream')
  stream(): Observable<MessageEvent> {
    const updates = this.featureFlags.changes().pipe(map((data) => ({ type: 'flags', data })));
    const heartbeat = interval(HEARTBEAT_MS).pipe(map(() => ({ type: 'ping', data: '' })));
    return merge(updates, heartbeat);
  }

  @Get(':name/set')
  @Header('Cache-Control', 'no-store')
  set(@Param('name') name: string, @Query('value') value: unknown): FeatureFlags {
    const flagName = parseFlagName(name);
    return this.featureFlags.set(flagName, parseFlagValue(flagName, value));
  }

  @Get(':name/reset')
  @Header('Cache-Control', 'no-store')
  reset(@Param('name') name: string): FeatureFlags {
    return this.featureFlags.reset(parseFlagName(name));
  }
}
