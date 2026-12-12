export const isValidBookingAttempt = (value: string | null): value is string =>
  value !== null && /^[\w-]{8,64}$/.test(value);
