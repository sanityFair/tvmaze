import { HttpError } from '../core/http-client';

export type ApiFailureKind =
  | 'offline'
  | 'invalid-request'
  | 'unauthorized'
  | 'rejected'
  | 'rate-limited'
  | 'unavailable'
  | 'server-error';

export type ApiFailure = { kind: ApiFailureKind; message: string };

const kindByStatus: Record<number, ApiFailureKind> = {
  400: 'invalid-request',
  401: 'unauthorized',
  429: 'rate-limited',
  502: 'unavailable',
};

const toKind = (status: number): ApiFailureKind =>
  kindByStatus[status] ?? (status >= 500 ? 'server-error' : 'rejected');

export const toApiFailure = (reason: unknown): ApiFailure => {
  if (reason instanceof HttpError) return { kind: toKind(reason.status), message: reason.message };
  const message = reason instanceof Error ? reason.message : 'Network request failed';
  return { kind: 'offline', message };
};
