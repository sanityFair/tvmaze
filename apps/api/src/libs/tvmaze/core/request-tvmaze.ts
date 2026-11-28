import { readCache, writeCache } from './tvmaze-cache.js';

const DEFAULT_BASE_URL = 'https://api.tvmaze.com';
const REQUEST_TIMEOUT_MS = 10_000;

export class TvMazeError extends Error {
  readonly status: number | null;

  constructor(status: number | null) {
    super(status === null ? 'TVMaze is unreachable' : `TVMaze responded with ${status}`);
    this.name = 'TvMazeError';
    this.status = status;
  }
}

export type TvMazeResponse<T> = { data: T; key: string; fromCache: boolean };

const toUrl = (path: string, params: Record<string, string>): URL => {
  const url = new URL(path, process.env.TVMAZE_BASE_URL ?? DEFAULT_BASE_URL);
  url.search = new URLSearchParams(Object.entries(params).sort()).toString();
  return url;
};

const fetchJson = async (url: URL): Promise<unknown> => {
  let response: Response;

  try {
    response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new TvMazeError(null);
  }

  if (!response.ok) throw new TvMazeError(response.status);
  return response.json();
};

export const requestTvMaze = async <T>(
  path: string,
  params: Record<string, string> = {},
): Promise<TvMazeResponse<T>> => {
  const url = toUrl(path, params);
  const key = `${url.pathname}${url.search}`;

  const cached = readCache<T>(key);
  if (cached !== undefined) return { data: cached, key, fromCache: true };

  const data = (await fetchJson(url)) as T;
  writeCache(key, data);
  return { data, key, fromCache: false };
};
