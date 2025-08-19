import { type JSX } from 'react';

import Cookies from 'js-cookie';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProperties {
  children: JSX.Element;
}

export function ProtectedRoute({ children }: Readonly<ProtectedRouteProperties>) {
  const token = Cookies.get('token');

  if (!token) {
    return <Navigate to='/login' replace />;
  }

  return children;
}
