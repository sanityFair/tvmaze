import {
  ArrowRightIcon,
  FilmStripIcon,
  FunnelIcon,
  HeartIcon,
  type Icon,
  MagnifyingGlassIcon,
  SignInIcon,
  SquaresFourIcon,
  WarningCircleIcon,
  TicketIcon,
} from '@phosphor-icons/react';

import type { AnalyticsPageModel } from '../../analytics-page-model';

type TimelineItemProps = {
  item: AnalyticsPageModel['sessions'][number]['items'][number];
};

const CATEGORY_ICONS: Record<TimelineItemProps['item']['category'], Icon> = {
  navigation: SquaresFourIcon,
  search: MagnifyingGlassIcon,
  filter: FunnelIcon,
  pagination: ArrowRightIcon,
  show: FilmStripIcon,
  favorite: HeartIcon,
  ticket: TicketIcon,
  auth: SignInIcon,
  error: WarningCircleIcon,
};

export const TimelineItem = ({ item }: TimelineItemProps) => {
  const CategoryIcon = CATEGORY_ICONS[item.category];

  return (
    <li className="relative grid grid-cols-[1.75rem_1fr] gap-3 pb-5 before:absolute before:top-8 before:bottom-1 before:left-[0.875rem] before:w-px before:bg-white/10 last:pb-0 last:before:hidden">
      <span
        aria-hidden
        data-category={item.category}
        className="flex size-7 items-center justify-center rounded-full bg-white/[0.06] text-muted-foreground data-[category=error]:text-destructive data-[category=favorite]:text-destructive"
      >
        <CategoryIcon className="size-3.5" />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <time className="text-xs text-muted-foreground tabular-nums">{item.time}</time>
        <p className="text-sm font-bold text-balance">{item.title}</p>
        <p className="truncate text-xs text-muted-foreground">{item.detail}</p>
      </div>
    </li>
  );
};
