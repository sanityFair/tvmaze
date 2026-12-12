const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

export const formatDay = (isoDate: string): string => dayFormat.format(new Date(isoDate));
