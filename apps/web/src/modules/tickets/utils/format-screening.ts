const dayFormat = new Intl.DateTimeFormat('en', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});
const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'UTC',
});

export const formatScreeningDay = (startsAt: string) => dayFormat.format(new Date(startsAt));
export const formatScreeningTime = (startsAt: string) => timeFormat.format(new Date(startsAt));
export const formatScreening = (startsAt: string) =>
  formatScreeningDay(startsAt) + ' · ' + formatScreeningTime(startsAt) + ' UTC';
