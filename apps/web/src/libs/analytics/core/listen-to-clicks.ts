export type TrackedClick = { target: string; value: string | null };

const findTrackedClick = (target: EventTarget | null): TrackedClick | null => {
  if (!(target instanceof Element)) return null;

  const element = target.closest<HTMLElement>('[data-track]');
  const name = element?.dataset.track;
  if (!element || !name) return null;
  return { target: name, value: element.dataset.trackValue ?? null };
};

export const listenToClicks = (listener: (click: TrackedClick) => void): (() => void) => {
  const handleClick = (event: MouseEvent) => {
    const click = findTrackedClick(event.target);
    if (click) listener(click);
  };

  document.addEventListener('click', handleClick, { capture: true });
  return () => document.removeEventListener('click', handleClick, { capture: true });
};
