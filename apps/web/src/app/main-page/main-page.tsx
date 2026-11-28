import { Outlet } from 'react-router';

import { useMainPage } from './logic/use-main-page';
import { MainHeader } from './main-header/main-header';

export const MainPage = () => {
  const page = useMainPage();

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
