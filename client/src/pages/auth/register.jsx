import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { registerUser } from '@/store/auth-slice';
import CommonForm from '@/components/common/form';
import { registerFormControls } from '@/config';

const initialState = {
  username: '',
  email: '',
  password: '',
};

const AuthRegister = () => {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function onSubmit(event) {
    event.preventDefault();
    dispatch(registerUser(formData))
      .then((data) => {
        if (data?.payload?.success) {
          toast.success(data?.payload?.message || 'User registered successfully!', {
            position: 'top-right',
          });
          navigate('/auth/login');
        } else {
          toast.error('Registration Failed! Please try again.', {
            position: 'top-left',
          });
        }
      })
      .catch((error) => {
        toast.error('An error occurred. Please try again later.', {
          position: 'top-left',
        });
        console.error('Error during registration:', error);
      });
    console.log('Form Submitted:', formData);
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Create a new Account
        </h1>
        <p className="mt-2">
          Already have an account?
          <Link className="font-medium ml-2 text-primary hover:underline" to="/auth/login">
            Login
          </Link>
        </p>
        <CommonForm
          formControls={registerFormControls}
          buttonText="Signup"
          formData={formData}
          setFormData={setFormData}
          onSubmit={onSubmit}
        />
      </div>
    </div>
  );
};

export default AuthRegister;
