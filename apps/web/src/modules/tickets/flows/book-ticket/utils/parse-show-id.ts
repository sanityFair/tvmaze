export const parseShowId = (value: string | undefined): number | null => {
  const showId = Number(value);
  return Number.isSafeInteger(showId) && showId > 0 ? showId : null;
};
