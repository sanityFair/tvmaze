import { HeartIcon, TelevisionSimpleIcon } from '@phosphor-icons/react';
import type { ClickTarget } from '@tvmaze/contracts';

import { Toggle } from '~/ui-kit/toggle';

import { BuyTicketButton } from '../buy-ticket-button/buy-ticket-button';
import type { ShowCardModel } from '../show-card-model';

type TapeCardProps = {
  card: ShowCardModel;
};

const Reel = () => (
  <span
    aria-hidden
    className="size-7 rounded-full border-2 border-white/15 bg-[repeating-conic-gradient(rgb(255_255_255/0.18)_0_8deg,transparent_8deg_60deg)] transition-transform duration-700 ease-out group-hover:rotate-180 motion-reduce:group-hover:rotate-0"
  />
);

export const TapeCard = ({ card }: TapeCardProps) => (
  <article className="group relative animate-fade rounded-xl border border-white/10 bg-[#121214] p-2.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.05),0_18px_40px_-24px_rgb(0_0_0/0.9)] transition-[border-color] duration-300 focus-within:border-white/30 hover:border-white/20 sm:p-3">
    <div className="flex items-center justify-between px-1 pb-2 font-mono text-[0.625rem] tracking-[0.25em] text-white/40 uppercase">
      <span>VHS · T-120</span>
      {card.rating && (
        <p className="tracking-normal tabular-nums">
          <span aria-hidden className="text-rating">
            RATED {card.rating}
          </span>
          <span className="sr-only">{card.ratingLabel}</span>
        </p>
      )}
    </div>

    <div className="grid grid-cols-[4.5rem_1fr] gap-3 sm:grid-cols-[6rem_1fr]">
      {card.posterUrl ? (
        <img
          src={card.posterUrl}
          alt=""
          loading="lazy"
          className="aspect-[2/3] w-full rounded-sm bg-white/5 object-cover grayscale-[35%] contrast-110"
        />
      ) : (
        <div
          aria-hidden
          className="flex aspect-[2/3] w-full items-center justify-center rounded-sm bg-white/5 text-white/25"
        >
          <TelevisionSimpleIcon className="size-7" />
        </div>
      )}

      <div className="flex min-w-0 -rotate-[0.4deg] flex-col gap-1.5 rounded-sm bg-[#ece6d6] bg-[repeating-linear-gradient(180deg,transparent_0_1.35rem,rgb(30_60_120/0.12)_1.35rem_calc(1.35rem+1px))] px-3 py-2 text-[#1d1b17] shadow-[0_1px_0_rgb(0_0_0/0.4)]">
        <h2 className="font-heading text-base leading-tight font-bold tracking-wide text-balance uppercase sm:text-lg">
          <a
            href={card.url}
            target="_blank"
            rel="noreferrer"
            data-track={'card-open-tvmaze' satisfies ClickTarget}
            data-track-value={card.title}
            className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {card.title}
            <span className="sr-only"> (opens on TVMaze in a new tab)</span>
          </a>
        </h2>

        {(card.years || card.hasGenres) && (
          <p className="font-mono text-[0.6875rem] tracking-wider text-[#1d1b17]/65 uppercase">
            {card.years}
            {card.years && card.hasGenres && ' · '}
            {card.hasGenres && <span aria-label="Genres">{card.genres.join(' / ')}</span>}
          </p>
        )}

        <p
          className="line-clamp-2 text-xs/relaxed text-[#1d1b17]/80 data-[empty=true]:italic"
          data-empty={!card.hasSummary}
        >
          {card.summary}
        </p>
      </div>
    </div>

    <div className="mt-2.5 flex items-center gap-3 rounded-md bg-black/40 px-3 py-1.5">
      <Reel />
      <span
        aria-hidden
        className="h-2 flex-1 rounded-full bg-[#2a1f18] shadow-[inset_0_1px_2px_rgb(0_0_0/0.8)]"
      />
      <Reel />
      {card.onBuyTicket && <BuyTicketButton onClick={card.onBuyTicket} />}
      <Toggle
        size="sm"
        aria-label={card.favoriteLabel}
        data-track={'card-favorite' satisfies ClickTarget}
        data-track-value={card.title}
        pressed={card.isFavorite}
        onPressedChange={card.onToggleFavorite}
        className="relative z-10 -my-1 text-white/50 hover:bg-white/5 hover:text-foreground aria-pressed:bg-transparent aria-pressed:text-destructive"
      >
        <HeartIcon aria-hidden weight={card.isFavorite ? 'fill' : 'regular'} />
      </Toggle>
    </div>
  </article>
);
