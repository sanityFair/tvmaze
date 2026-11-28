const pluralRules = new Intl.PluralRules('en-US');

export type PluralForms = { one: string; other: string };

export const formatCount = (count: number, { one, other }: PluralForms): string =>
  `${count} ${pluralRules.select(count) === 'one' ? one : other}`;
