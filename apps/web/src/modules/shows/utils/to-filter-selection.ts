export const ALL = '__all__';

export const toFilterSelection = (value: string | undefined): string | null =>
  value === undefined || value === ALL ? null : value;
