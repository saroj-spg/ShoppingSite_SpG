
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import CommonForm from '@/components/common/form';
import { loginFormControls } from '@/config';

import { loginUser } from '@/store/auth-slice';
import 'react-toastify/dist/ReactToastify.css';

const initialState = { email: '', password: '' };

const AuthLogin = () => {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData))
      .then((res) => {
        if (res?.payload?.success) {
          toast.success(res.payload.message || 'Login successful');
          const role = res.payload?.user?.role;
          if (role === 'admin') {
            navigate('/admin/dashboard');
            window.location.reload();
          } else {
            navigate('/shop/home');
            window.location.reload();
          }
        } else {
          toast.error(res.payload?.message || 'Login failed');
        }
      })
      .catch(() => toast.error('Something went wrong!'));
  };

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Sign in to your account
        </h1>
        <p className="mt-2">
          Don't have an account?
          <Link className="font-medium ml-2 text-primary hover:underline" to="/auth/register">
            Register
          </Link>
        </p>
        <CommonForm
          formControls={loginFormControls}
          buttonText="Sign In"
          formData={formData}
          setFormData={setFormData}
          onSubmit={onSubmit}
        />
        <Link
          className="mt-2 text-sm text-blue-600 hover:underline block"
          to="/auth/forgot-password"
        >
          Forgot password?
        </Link>
      </div>
    </div>
  );
};

export default AuthLogin;