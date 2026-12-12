export const readBookingQuery = (params: URLSearchParams) => ({
  hallId: params.get('hall'),
  startsAt: params.get('time'),
  seat: params.get('seat'),
  attemptId: params.get('attempt'),
});
