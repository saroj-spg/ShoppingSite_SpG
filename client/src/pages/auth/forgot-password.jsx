
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  forgotPassword,
  verifyOtp,
  resetPassword,
} from '@/store/auth-slice';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const query = useQuery();


  const step = Number(query.get('step')) || 1;
  const email = query.get('email') || '';
  const otpFromUrl = query.get('otp') || '';

  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const resetAll = () => {
    setOtp('');
    setNewPassword('');
    navigate('/auth/login', { replace: true });
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email) return toast.error('Enter your email.');
    const res = await dispatch(forgotPassword({ email }));
    if (res?.payload?.success) {
      toast.success('OTP sent to your email.');
      navigate(`/auth/forgot-password?step=2&email=${encodeURIComponent(email)}`, { replace: true });
    } else {
      toast.error(res?.payload?.message || 'Failed to send OTP.');
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) return toast.error('Enter the OTP sent to your email.');
    const res = await dispatch(verifyOtp({ email, otp }));
    if (res?.payload?.success) {
      toast.success('OTP verified. Set your new password.');
      // Store OTP in URL for step 3
      navigate(`/auth/forgot-password?step=3&email=${encodeURIComponent(email)}&otp=${encodeURIComponent(otp)}`, { replace: true });
    } else {
      toast.error(res?.payload?.message || 'Invalid or expired OTP.');
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    // Use otp from URL for reset
    const otpToSend = otpFromUrl;
    if (!newPassword) return toast.error('Enter your new password.');
    if (!otpToSend) return toast.error('OTP missing, please restart the process.');
    const res = await dispatch(resetPassword({ email, otp: otpToSend, newPassword }));
    if (res?.payload?.success) {
      toast.success('Password reset successful. Please login.');
      resetAll();
    } else {
      toast.error(res?.payload?.message || 'Failed to reset password.');
    }
  };

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Forgot Password
        </h1>
        <p className="mt-2">
          <Link className="font-medium ml-2 text-primary hover:underline" to="/auth/login">
            Back to Login
          </Link>
        </p>
        <div className="mt-4">
          {step === 1 && (
            <form onSubmit={handleSendOtp}>
              <input
                type="email"
                className="border p-2 w-full rounded mb-2"
                placeholder="Enter your email"
                value={email}
                onChange={e =>
                  navigate(`/auth/forgot-password?step=1&email=${encodeURIComponent(e.target.value)}`, { replace: true })
                }
                required
              />
              <button className="w-full bg-blue-600 text-white py-2 rounded" type="submit">
                Send OTP
              </button>
            </form>
          )}
          {step === 2 && (
            <form onSubmit={handleVerifyOtp}>
              <input
                type="text"
                className="border p-2 w-full rounded mb-2"
                placeholder="Enter OTP"
                value={otp}
                onChange={e => setOtp(e.target.value)}
                required
              />
              <button className="w-full bg-blue-600 text-white py-2 rounded" type="submit">
                Verify OTP
              </button>
            </form>
          )}
          {step === 3 && (
            <form onSubmit={handleResetPassword}>
              <input
                type="password"
                className="border p-2 w-full rounded mb-2"
                placeholder="Enter new password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                required
              />
              <button className="w-full bg-blue-600 text-white py-2 rounded" type="submit">
                Reset Password
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;