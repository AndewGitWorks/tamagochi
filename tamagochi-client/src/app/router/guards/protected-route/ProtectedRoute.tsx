import { Navigate, Outlet } from 'react-router';

import { useAppSelector } from '@/shared/store/hooks';

export const ProtectedRoute = () => {
  const userStatus = useAppSelector((state) => state.auth.authStatus);

  if (userStatus === 'unauthenticated') {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
