import { Module } from '@nestjs/common';

import { AnalyticsModule } from './analytics/analytics.module.js';
import { AuthModule } from './auth/auth.module.js';
import { FavoritesModule } from './favorites/favorites.module.js';
import { FeatureFlagsModule } from './feature-flags/feature-flags.module.js';
import { ShowsModule } from './shows/shows.module.js';

@Module({
  imports: [AuthModule, ShowsModule, FavoritesModule, FeatureFlagsModule, AnalyticsModule],
})
export class AppModule {}
