import type { PageName } from '@tvmaze/contracts';

const PAGE_BY_PATH: Record<string, PageName> = {
  '/': 'search',
  '/favorites': 'favorites',
  '/login': 'login',
};

export const getPageName = (pathname: string): PageName | null => PAGE_BY_PATH[pathname] ?? null;
