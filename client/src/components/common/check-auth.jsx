import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const CheckAuth = ({ isAuthenticated, isChecking, user, children }) => {
  const location = useLocation();
  const path = location.pathname;

  const isAuthPath = path.startsWith('/auth');
  const isAdminPath = path.startsWith('/admin');
  const isShopPath = path.startsWith('/shop');
  const isProtectedShopPath = path.startsWith('/shop/account');

  if (isChecking) {
    return <div>Checking authentication...</div>; 
  }


  if (!isAuthenticated) {
    if (isProtectedShopPath || (!isAuthPath && !isShopPath)) {
      return <Navigate to="/auth/login" state={{ from: location }} replace />;
    }
  }


  if (isAuthenticated && isAuthPath) {
    return user?.role === 'admin'
      ? <Navigate to="/admin/dashboard" replace />
      : <Navigate to="/shop/home" replace />;
  }


  if (isAuthenticated && user?.role !== 'admin' && isAdminPath) {
    return <Navigate to="/unauth" replace />;
  }


  if (isAuthenticated && user?.role === 'admin' && isShopPath) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <>{children}</>;
};

export default CheckAuth;
