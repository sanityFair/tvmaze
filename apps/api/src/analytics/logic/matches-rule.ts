import type { FieldRule } from './event-schema.js';

const MAX_STRING_LENGTH = 200;

const isString = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= MAX_STRING_LENGTH;

const isNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

export const matchesRule = (value: unknown, rule: FieldRule): boolean => {
  if (typeof rule !== 'string') return rule.some((option) => option === value);
  if (rule === 'string') return isString(value);
  if (rule === 'number') return isNumber(value);
  if (value === null) return true;
  return rule === 'string?' ? isString(value) : isNumber(value);
};
