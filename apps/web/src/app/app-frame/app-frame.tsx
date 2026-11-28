import type { ReactNode } from 'react';

import { BackdropSide } from './backdrop-side/backdrop-side';

type AppFrameProps = {
  children: ReactNode;
};

export const AppFrame = ({ children }: AppFrameProps) => (
  <div className="min-h-dvh bg-background md:grid md:grid-cols-[1fr_minmax(0,46rem)_1fr]">
    <BackdropSide side="left" />
    <main className="relative z-10 min-h-dvh min-w-0 bg-background md:shadow-[0_0_80px_24px_#0a0a0a]">
      {children}
    </main>
    <BackdropSide side="right" />
  </div>
);
