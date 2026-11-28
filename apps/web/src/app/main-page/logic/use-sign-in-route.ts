import { useLocation, useNavigate } from 'react-router';

export const useSignInRoute = () => {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  return () => {
    navigate(`/login?from=${encodeURIComponent(pathname + search)}`);
  };
};
