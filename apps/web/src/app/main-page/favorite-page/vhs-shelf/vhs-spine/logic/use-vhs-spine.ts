import type { Show } from '@tvmaze/contracts';
import { useMemo } from 'react';

import { formatSpineLabel } from './utils/format-spine-label';
import { getAnimationDelay } from './utils/get-animation-delay';
import { getSpineDesign } from './utils/get-spine-design';

export const useVhsSpine = (show: Show, index: number, isRemoved: boolean) => {
  const design = useMemo(() => getSpineDesign(show), [show]);
  const year = show.premiered?.slice(0, 4) ?? null;
  const rating = show.rating.average;

  return {
    title: show.name,
    label: formatSpineLabel(show.name, year, isRemoved),
    studio: show.type,
    year,
    rating: rating === null ? null : rating.toFixed(1),
    posterUrl: design.hasPosterStrip ? (show.image?.medium ?? null) : null,
    formatLabel: design.formatLabel,
    titleClassName: design.titleClassName,
    style: {
      ...design.style,
      animationDelay: getAnimationDelay(index),
    },
  };
};
