import { Outlet } from 'react-router';

import { useShowsLayout } from './logic/use-shows-layout';
import { MainHeader } from './main-header/main-header';

export const ShowsLayout = () => {
  const page = useShowsLayout();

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
