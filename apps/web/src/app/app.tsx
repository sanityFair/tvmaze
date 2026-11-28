import { Outlet } from 'react-router';

import { Toaster } from '~/ui-kit/toast';

import { BackdropSide } from './backdrop-side/backdrop-side';
import { useApp } from './logic/use-app';

export const App = () => {
  useApp();

  return (
    <div className="min-h-dvh bg-background md:grid md:grid-cols-[1fr_minmax(0,46rem)_1fr]">
      <BackdropSide side="left" />
      <main className="relative z-10 min-h-dvh min-w-0 bg-background md:shadow-[0_0_80px_24px_#0a0a0a]">
        <Outlet />
      </main>
      <BackdropSide side="right" />
      <Toaster />
    </div>
  );
};
