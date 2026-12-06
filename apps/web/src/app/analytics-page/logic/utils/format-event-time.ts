const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

export const formatEventTime = (isoDate: string): string => timeFormat.format(new Date(isoDate));
