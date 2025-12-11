import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes, Navigate } from 'react-router-dom';
import { checkAuth, setUser } from './store/auth-slice';

import CheckAuth from './components/common/check-auth';
import { Skeleton } from './components/ui/skeleton';

import AuthLayout from './components/auth/layout';
import AuthLogin from './pages/auth/login';
import AuthRegister from './pages/auth/register';

import AdminLayout from './components/admin-view/layout';
import AdminDashboard from './pages/admin-view/dashboard';
import AdminProducts from './pages/admin-view/products';
import AdminOrders from './pages/admin-view/orders';
import AdminUsersManagement from './pages/admin-view/users';
import AdminContactManagement from './pages/admin-view/contacts';

import ShoppingLayout from './components/shopping-view/layout';
import ShoppingHome from './pages/shopping-view/home';
import ShoppingContact from './pages/shopping-view/contact';
import ShoppingAbout from './pages/shopping-view/about';
import ShoppingAccount from './pages/shopping-view/account';
import ShoppingOrders from './components/shopping-view/orders';
import ShoppingCheckout from './pages/shopping-view/checkout';
import ShoppingListing from './pages/shopping-view/listing';

import SearchProducts from './pages/shopping-view/search';

import NotFound from './pages/not-found';
import UnauthPage from './pages/unauth-page';
import PaymentFailurePage from './components/shopping-view/payment-failure';
import PaymentSuccessPage from './components/shopping-view/payment-success';
import 'react-toastify/dist/ReactToastify.css';
import ForgotPassword from './pages/auth/forgot-password';

const App = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, isLoading } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser && storedUser !== 'undefined') {
      dispatch(setUser(JSON.parse(storedUser)));
    }
  }, [dispatch]);

  if (isLoading) return <Skeleton className="bg-black-200 w-[300px] h-[600px]" />;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/shop/home" replace />} />

      {/* Auth Routes */}
      <Route
        path="/auth"
        element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user} isChecking={isLoading}>
            <AuthLayout />
          </CheckAuth>
        }
      >
        <Route path="login" element={<AuthLogin />} />
        <Route path="register" element={<AuthRegister />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user} isChecking={isLoading}>
            <AdminLayout />
          </CheckAuth>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="users" element={<AdminUsersManagement />} />
        <Route path="contacts" element={<AdminContactManagement />} />
      </Route>

      {/* Shopping Routes */}
      <Route
        path="/shop"
        element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user} isChecking={isLoading}>
            <ShoppingLayout />
          </CheckAuth>
        }
      >
        <Route path="home" element={<ShoppingHome />} />
        <Route path="contact" element={<ShoppingContact />} />
        <Route path="about" element={<ShoppingAbout />} />
        <Route path="account" element={<ShoppingAccount />} />
        <Route path="checkout" element={<ShoppingCheckout />} />
        <Route path="listing" element={<ShoppingListing />} />
        <Route path="orders" element={<ShoppingOrders />} />
        
        {/* Nested Routes for Shopping */}
       
        <Route path="payment-success" element={<PaymentSuccessPage />} />
         <Route path="payment-failure" element={<PaymentFailurePage />} />
        <Route path="search" element={<SearchProducts />} />
    
      </Route>

      {/* Special Routes */}
      <Route path="/unauth" element={<UnauthPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
