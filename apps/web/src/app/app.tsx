import { Outlet } from 'react-router';

import { Toaster } from '~/ui-kit/toast';

import { AppFrame } from './app-frame/app-frame';
import { useApp } from './logic/use-app';

export const App = () => {
  useApp();

  return (
    <>
      <AppFrame>
        <Outlet />
      </AppFrame>
      <Toaster />
    </>
  );
};
