import type { ClickTarget } from '@tvmaze/contracts';

import { ALL, toFilterSelection } from '~/modules/shows/utils/to-filter-selection';
import { ToggleGroup, ToggleGroupItem } from '~/ui-kit/toggle-group';

const CHIP_CLASS =
  'h-8 rounded-full border-white/10 px-3.5 text-[0.8rem] text-muted-foreground transition-colors hover:border-white/25 hover:bg-transparent hover:text-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background';

type GenreChipsProps = {
  genres: string[];
  selectedGenre: string | null;
  onGenreChange: (genre: string | null) => void;
};

export const GenreChips = ({ genres, selectedGenre, onGenreChange }: GenreChipsProps) => (
  <ToggleGroup
    aria-label="Filter by genre"
    variant="outline"
    value={[selectedGenre ?? ALL]}
    onValueChange={([next]) => onGenreChange(toFilterSelection(next))}
    className="w-full animate-fade flex-wrap"
  >
    <ToggleGroupItem
      value={ALL}
      className={CHIP_CLASS}
      data-track={'genre-chip' satisfies ClickTarget}
      data-track-value="All"
    >
      All genres
    </ToggleGroupItem>
    {genres.map((genre) => (
      <ToggleGroupItem
        key={genre}
        value={genre}
        className={CHIP_CLASS}
        data-track={'genre-chip' satisfies ClickTarget}
        data-track-value={genre}
      >
        {genre}
      </ToggleGroupItem>
    ))}
  </ToggleGroup>
);
