import type { RequestFailure } from '~/libs/api';

const TOO_MANY_REQUESTS = 429;
const SERVER_ERROR = 500;

export const isTechnicalFailure = ({ status }: RequestFailure): boolean =>
  status === null || status === TOO_MANY_REQUESTS || status >= SERVER_ERROR;
