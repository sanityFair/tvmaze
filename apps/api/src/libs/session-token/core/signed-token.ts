import { createHmac, timingSafeEqual } from 'node:crypto';

const sign = (data: string, secret: string): string =>
  createHmac('sha256', secret).update(data).digest('base64url');

const hasValidSignature = (data: string, signature: string, secret: string): boolean => {
  const expected = Buffer.from(sign(data, secret));
  const actual = Buffer.from(signature);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
};

export const createSignedToken = (payload: object, secret: string): string => {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${data}.${sign(data, secret)}`;
};

export const readSignedToken = (token: string, secret: string): unknown => {
  const [data, signature, ...rest] = token.split('.');
  if (!data || !signature || rest.length > 0) return null;
  if (!hasValidSignature(data, signature, secret)) return null;

  try {
    return JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
};
