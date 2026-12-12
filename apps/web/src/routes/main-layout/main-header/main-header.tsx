import { TicketIcon, ChartLineUpIcon, HeartIcon, SignInIcon } from '@phosphor-icons/react';
import type { ClickTarget } from '@tvmaze/contracts';
import { Link, NavLink } from 'react-router';

import { Button, buttonVariants } from '~/ui-kit/button';
import { Toggle } from '~/ui-kit/toggle';

import { useMainHeader } from './logic/use-main-header';
import { UserMenu } from './user-menu/user-menu';

type MainHeaderProps = {
  isFavoritesOpen: boolean;
  onFavoritesOpenChange: (open: boolean) => void;
  onSignIn: () => void;
};

export const MainHeader = ({
  isFavoritesOpen,
  onFavoritesOpenChange,
  onSignIn,
}: MainHeaderProps) => {
  const header = useMainHeader();

  return (
    <header className="flex min-h-18 flex-wrap items-center justify-between gap-4 px-4 pt-8 pb-2 sm:px-8 sm:pt-10">
      <div className="flex items-center gap-2">
        <h1 className="w-fit animate-rgb-drift font-heading text-2xl font-bold tracking-wide text-white rgb-split hover:animate-rgb-glitch hover:rgb-split-strong motion-reduce:animate-none">
          <Link to="/" aria-label="TVMaze – Search">
            TVMaze
          </Link>
        </h1>
        <NavLink
          to="/analytics"
          aria-label="Analytics"
          title="Analytics"
          data-track={'header-analytics' satisfies ClickTarget}
          className={buttonVariants({
            variant: 'ghost',
            size: 'icon',
            className:
              'rounded-full text-muted-foreground hover:text-foreground aria-[current=page]:bg-white/10 aria-[current=page]:text-foreground',
          })}
        >
          <ChartLineUpIcon aria-hidden />
        </NavLink>
      </div>
      {header.sessionStatus === 'anonymous' && (
        <Button
          variant="ghost"
          onClick={onSignIn}
          data-track={'header-sign-in' satisfies ClickTarget}
          className="h-10 gap-2 rounded-full bg-white/5 px-4 hover:bg-white/10"
        >
          <SignInIcon aria-hidden />
          Sign in
        </Button>
      )}
      {header.sessionStatus === 'authenticated' && (
        <div className="flex min-w-0 animate-fade items-center gap-2">
          <NavLink
            to="/upcoming"
            aria-label="Upcoming shows"
            title="Upcoming shows"
            data-track={'header-upcoming' satisfies ClickTarget}
            className={buttonVariants({
              variant: 'ghost',
              size: 'icon',
              className: 'rounded-full aria-[current=page]:bg-white/10',
            })}
          >
            <TicketIcon aria-hidden />
          </NavLink>
          <UserMenu />
          <Toggle
            aria-label={header.favoritesLabel}
            data-track={'header-favorites' satisfies ClickTarget}
            pressed={isFavoritesOpen}
            onPressedChange={onFavoritesOpenChange}
            className="h-10 shrink-0 gap-2 rounded-full bg-white/5 px-4 text-sm tabular-nums hover:bg-white/10 aria-pressed:bg-white/15"
          >
            <HeartIcon
              aria-hidden
              weight={isFavoritesOpen ? 'fill' : 'regular'}
              className="size-4 text-destructive"
            />
            <span aria-hidden>{header.favoritesCount}</span>
          </Toggle>
        </div>
      )}
    </header>
  );
};
