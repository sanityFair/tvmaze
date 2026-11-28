import { useCallback, useEffect, useRef, useState } from 'react';

import { getScrollBehavior, useViewportWidth } from '../libs/viewport';

const SCROLL_RATIO = 0.8;

export const useVhsShelf = (itemCount: number) => {
  const shelfRef = useRef<HTMLUListElement>(null);
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const viewportWidth = useViewportWidth();

  const updateScrollState = useCallback(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    setCanScrollPrevious(shelf.scrollLeft > 1);
    setCanScrollNext(shelf.scrollLeft + shelf.clientWidth < shelf.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateScrollState();
  }, [updateScrollState, itemCount, viewportWidth]);

  const scrollBy = (direction: 1 | -1) => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    shelf.scrollBy({
      left: direction * shelf.clientWidth * SCROLL_RATIO,
      behavior: getScrollBehavior(),
    });
  };

  return {
    shelfRef,
    onScroll: updateScrollState,
    canScrollPrevious,
    canScrollNext,
    hasOverflow: canScrollPrevious || canScrollNext,
    scrollPrevious: () => scrollBy(-1),
    scrollNext: () => scrollBy(1),
  };
};
