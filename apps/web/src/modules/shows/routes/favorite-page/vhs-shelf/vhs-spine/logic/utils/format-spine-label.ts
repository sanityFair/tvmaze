export const formatSpineLabel = (
  title: string,
  year: string | null,
  isRemoved: boolean,
): string => {
  const parts = isRemoved ? [title, year, 'removed from favorites'] : [title, year];
  return parts.filter((part) => part !== null).join(', ');
};
