import { Outlet } from 'react-router';

import { useMainLayout } from './logic/use-main-layout';
import { MainHeader } from './main-header/main-header';

export const MainLayout = () => {
  const page = useMainLayout();

  return (
    <>
      <MainHeader
        isFavoritesOpen={page.isFavoritesOpen}
        onFavoritesOpenChange={page.onFavoritesOpenChange}
        onSignIn={page.onSignIn}
      />
      <Outlet context={page.outlet} />
    </>
  );
};
