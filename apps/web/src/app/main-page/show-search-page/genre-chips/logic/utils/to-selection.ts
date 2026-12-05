export const ALL = '__all__';

export const toSelection = (value: string | undefined): string | null =>
  value === undefined || value === ALL ? null : value;
