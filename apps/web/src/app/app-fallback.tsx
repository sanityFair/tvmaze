import { Spinner } from '~/ui-kit/spinner';

import { AppFrame } from './app-frame/app-frame';

export const AppFallback = () => (
  <AppFrame>
    <div className="flex items-center justify-center py-24">
      <Spinner aria-label="Checking session" className="size-6 text-muted-foreground" />
    </div>
  </AppFrame>
);
