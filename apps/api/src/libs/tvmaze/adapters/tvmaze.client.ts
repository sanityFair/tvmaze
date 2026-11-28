import { Injectable, Logger } from '@nestjs/common';
import type { Show } from '@tvmaze/contracts';

import { requestTvMaze } from '../core/request-tvmaze.js';
import type { TvMazeSearchResult, TvMazeShow } from '../core/tvmaze.types.js';
import { toHttpException } from './to-http-exception.js';
import { toShow } from './to-show.js';

@Injectable()
export class TvMazeClient {
  private readonly logger = new Logger(TvMazeClient.name);

  async searchShows(query: string): Promise<Show[]> {
    const q = query.trim().toLowerCase();
    const results = await this.get<TvMazeSearchResult[]>('/search/shows', { q });
    return results.map(({ show }) => toShow(show));
  }

  async getShow(id: number): Promise<Show> {
    return toShow(await this.get<TvMazeShow>(`/shows/${id}`));
  }

  private async get<T>(path: string, params: Record<string, string> = {}): Promise<T> {
    try {
      const { data, key, fromCache } = await requestTvMaze<T>(path, params);
      this.logger.log(fromCache ? `cache hit ${key}` : `cache miss ${key} → TVMaze`);
      return data;
    } catch (reason) {
      throw toHttpException(reason);
    }
  }
}
