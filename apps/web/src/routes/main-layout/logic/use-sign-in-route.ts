import { useLocation, useNavigate } from 'react-router';

import { buildSignInPath } from '~/modules/auth/utils/build-sign-in-path';

export const useSignInRoute = () => {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  return () => {
    navigate(buildSignInPath(pathname + search));
  };
};
