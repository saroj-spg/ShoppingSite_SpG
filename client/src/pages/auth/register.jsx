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
  confirmPassword: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordChecks = {
  length: /.{8,}/,
  lower: /[a-z]/,
  upper: /[A-Z]/,
  digit: /\d/,
  special: /[@$!%*?&#^()_\-+={}[\]|;:'",.<>/~`]/,
};

const validateFields = ({ username, email, password, confirmPassword }) => {
  const errors = {};
  const u = String(username || '').trim();
  const e = String(email || '').trim().toLowerCase();
  const p = password || '';
  const cp = confirmPassword || '';

  if (!u) errors.username = 'Username is required.';
  else if (u.length < 3) errors.username = 'Username must be at least 3 characters.';

  if (!e) errors.email = 'Email is required.';
  else if (!emailRegex.test(e)) errors.email = 'Email format is invalid.';
  else {
    const parts = e.split('@');
    const local = parts[0] || '';
    const domain = parts[1] || '';
    if (domain !== 'gmail.com') errors.email = 'Only gmail.com addresses are allowed.';
    else if (local.length < 1) errors.email = 'Email must include at least one character before @gmail.com.';
    else if (!/[A-Za-z]/.test(local)) errors.email = 'Email local part must include at least one letter before @gmail.com.';
  }

  if (!p) errors.password = 'Password is required.';
  else {
    const fails = [];
    if (!passwordChecks.length.test(p)) fails.push('at least 8 characters');
    if (!passwordChecks.lower.test(p)) fails.push('a lowercase letter');
    if (!passwordChecks.upper.test(p)) fails.push('an uppercase letter');
    if (!passwordChecks.digit.test(p)) fails.push('a digit');
    if (!passwordChecks.special.test(p)) fails.push('a special character');
    if (fails.length) errors.password = 'Password must contain ' + fails.join(', ') + '.';
  }

  if (!cp) errors.confirmPassword = 'Confirm Password is required.';
  else if (p && cp && p !== cp) errors.confirmPassword = 'Passwords do not match.';

  return { errors, values: { username: u, email: e, password: p } };
};

const AuthRegister = () => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (event) => {
    event.preventDefault();
    const { errors: fieldErrors, values } = validateFields(formData);
    if (Object.keys(fieldErrors).length) {
      setErrors(fieldErrors);
      Object.values(fieldErrors).forEach((msg) => toast.error(msg, { position: 'top-left' }));
      return;
    }
    setErrors({});
    dispatch(registerUser(values))
      .then((data) => {
        const body = data?.payload;
        if (body?.success) {
          toast.success(body.message || 'User registered successfully!', { position: 'top-right' });
          navigate('/auth/login');
          return;
        }
        if (body?.errors && typeof body.errors === 'object') {
          setErrors(body.errors);
          Object.values(body.errors).forEach((msg) => toast.error(msg, { position: 'top-left' }));
          return;
        }
        toast.error(body?.message || 'Registration Failed! Please try again.', { position: 'top-left' });
      })
      .catch((error) => {
        toast.error('An error occurred. Please try again later.', { position: 'top-left' });
        console.error('Error during registration:', error);
      });
  };

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Create a new Account</h1>
        <p className="mt-2">
          Already have an account?
          <Link className="font-medium ml-2 text-primary hover:underline" to="/auth/login">Login</Link>
        </p>

        <div className="text-left mb-2">
          {errors.username && <p className="text-sm text-red-600">Username: {errors.username}</p>}
          {errors.email && <p className="text-sm text-red-600">Email: {errors.email}</p>}
          {errors.password && <p className="text-sm text-red-600">Password: {errors.password}</p>}
          {errors.confirmPassword && <p className="text-sm text-red-600">Confirm Password: {errors.confirmPassword}</p>}
        </div>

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
