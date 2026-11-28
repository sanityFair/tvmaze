import type { Show } from '@tvmaze/contracts';

import { ClassicCard } from './classic-card/classic-card';
import { useShowCard } from './logic/use-show-card';
import { TapeCard } from './tape-card/tape-card';

type ShowCardProps = {
  show: Show;
  onSignIn: () => void;
};

export const ShowCard = ({ show, onSignIn }: ShowCardProps) => {
  const card = useShowCard(show, onSignIn);

  return card.design === 'tape' ? <TapeCard card={card} /> : <ClassicCard card={card} />;
};
