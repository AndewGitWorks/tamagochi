import { Navigate, Outlet } from 'react-router';

import { useAppSelector } from '@/shared/store/hooks';

export const AnonymousRoute = () => {
  const userStatus = useAppSelector((state) => state.auth.authStatus);

  if (userStatus === 'authenticated') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
