// import React, { useEffect, useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { Link, useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import CommonForm from '@/components/common/form';
// import { loginFormControls } from '@/config';

// import {
//   loginUser,
//   forgotPassword,
//   verifyOtp,
//   resetPassword,
// } from '@/store/auth-slice';
// import 'react-toastify/dist/ReactToastify.css';

// const initialState = { email: '', password: '' };

// const AuthLogin = () => {
//   const [formData, setFormData] = useState(initialState);
//   const [showForgot, setShowForgot] = useState(false);
//   const [forgotEmail, setForgotEmail] = useState('');
//   const [otpSent, setOtpSent] = useState(false);
//   const [otp, setOtp] = useState('');
//   const [newPassword, setNewPassword] = useState('');
//   const [resetStep, setResetStep] = useState(1);

//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // Keep showForgot in sync with resetStep > 1
//   useEffect(() => {
//     if (resetStep > 1 && !showForgot) {
//       setShowForgot(true);
//     }
//   }, [resetStep, showForgot]);

//   // Reset all forgot password fields and UI
//   const resetForgotForm = () => {
//     setResetStep(1);
//     setShowForgot(false);
//     setOtp('');
//     setNewPassword('');
//     setForgotEmail('');
//     setOtpSent(false);
//   };

//   // Handle login form submit
//   const onSubmit = (e) => {
//     e.preventDefault();
//     dispatch(loginUser(formData))
//       .then((res) => {
//         if (res?.payload?.success) {
//           toast.success(res.payload.message || 'Login successful');
//           const role = res.payload?.user?.role;
//           if (role === 'admin') {
//             navigate('/admin/dashboard');
//             window.location.reload();
//           } else {
//             navigate('/shop/home');
//             window.location.reload();
//           }
//         } else {
//           toast.error(res.payload?.message || 'Login failed');
//         }
//       })
//       .catch(() => toast.error('Something went wrong!'));
//   };

//   // Step 1: Send OTP
//   const handleForgotPassword = async (e) => {
//     e.preventDefault();
//     if (!forgotEmail) return toast.error('Enter your email.');
//     const res = await dispatch(forgotPassword({ email: forgotEmail }));
//     if (res?.payload?.success) {
//       toast.success('OTP sent to your email.');
//       setOtpSent(true);
//       setResetStep(2);
//       setShowForgot(true); // ensure forgot UI is visible
//     } else {
//       toast.error(res?.payload?.message || 'Failed to send OTP.');
//     }
//   };

//   // Step 2: Verify OTP
//   const handleVerifyOtp = async (e) => {
//     e.preventDefault();
//     if (!otp) return toast.error('Enter the OTP sent to your email.');
//     const res = await dispatch(verifyOtp({ email: forgotEmail, otp }));
//     if (res?.payload?.success) {
//       toast.success('OTP verified. Set your new password.');
//       setResetStep(3);
//       setShowForgot(true); // keep forgot UI visible
//     } else {
//       toast.error(res?.payload?.message || 'Invalid OTP.');
//     }
//   };

//   // Step 3: Reset Password
//   const handleResetPassword = async (e) => {
//     e.preventDefault();
//     if (!newPassword) return toast.error('Enter your new password.');
//     const res = await dispatch(resetPassword({ email: forgotEmail, otp, newPassword }));
//     if (res?.payload?.success) {
//       toast.success('Password reset successful. Please login.');
//       resetForgotForm();
//     } else {
//       toast.error(res?.payload?.message || 'Failed to reset password.');
//     }
//   };

//   return (
//     <div className="mx-auto w-full max-w-md space-y-6">
//       <div className="text-center">
//         <h1 className="text-3xl font-bold tracking-tight text-foreground">
//           Sign in to your account
//         </h1>
//         <p className="mt-2">
//           Don't have an account?
//           <Link className="font-medium ml-2 text-primary hover:underline" to="/auth/register">
//             Register
//           </Link>
//         </p>

//         {!showForgot ? (
//           <>
//             <CommonForm
//               formControls={loginFormControls}
//               buttonText="Sign In"
//               formData={formData}
//               setFormData={setFormData}
//               onSubmit={onSubmit}
//             />
//             <button
//               className="mt-2 text-sm text-blue-600 hover:underline"
//               onClick={() => setShowForgot(true)}
//               type="button"
//             >
//               Forgot password?
//             </button>
//           </>
//         ) : (
//           <div className="mt-4">
//             {resetStep === 1 && (
//               <form onSubmit={handleForgotPassword}>
//                 <input
//                   type="email"
//                   className="border p-2 w-full rounded mb-2"
//                   placeholder="Enter your email"
//                   value={forgotEmail}
//                   onChange={(e) => setForgotEmail(e.target.value)}
//                   required
//                 />
//                 <button className="w-full bg-blue-600 text-white py-2 rounded" type="submit">
//                   Send OTP
//                 </button>
//                 <button
//                   className="w-full mt-2 text-gray-600"
//                   type="button"
//                   onClick={resetForgotForm}
//                 >
//                   Back to Login
//                 </button>
//               </form>
//             )}

//             {resetStep === 2 && (
//               <form onSubmit={handleVerifyOtp}>
//                 <input
//                   type="text"
//                   className="border p-2 w-full rounded mb-2"
//                   placeholder="Enter OTP"
//                   value={otp}
//                   onChange={(e) => setOtp(e.target.value)}
//                   required
//                 />
//                 <button className="w-full bg-blue-600 text-white py-2 rounded" type="submit">
//                   Verify OTP
//                 </button>
//               </form>
//             )}

//             {resetStep === 3 && (
//               <form onSubmit={handleResetPassword}>
//                 <input
//                   type="password"
//                   className="border p-2 w-full rounded mb-2"
//                   placeholder="Enter new password"
//                   value={newPassword}
//                   onChange={(e) => setNewPassword(e.target.value)}
//                   required
//                 />
//                 <button className="w-full bg-blue-600 text-white py-2 rounded" type="submit">
//                   Reset Password
//                 </button>
//               </form>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AuthLogin;
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import CommonForm from '@/components/common/form';
import { loginFormControls } from '@/config';
import {
  loginUser,
  forgotPassword,
  verifyOtp,
  resetPassword,
} from '@/store/auth-slice';
import 'react-toastify/dist/ReactToastify.css';

const AuthLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({});
  const [resetStep, setResetStep] = useState(1); // 1 = Email, 2 = OTP, 3 = New Password
  const [emailForReset, setEmailForReset] = useState('');

  // Handle form input changes
  const handleInputChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // Login handler
  const handleLogin = async () => {
    if (!formData.email || !formData.password) {
      toast.error('Please enter email and password');
      return;
    }

    const res = await dispatch(loginUser(formData));
    if (res?.payload?.success) {
      toast.success('Login successful');
      navigate('/');
    } else {
      toast.error(res?.payload?.message || 'Login failed');
    }
  };

  // Forgot password → Step 1
  const handleForgotPassword = async () => {
    if (!formData.email) {
      toast.error('Please enter your email');
      return;
    }
    const res = await dispatch(forgotPassword({ email: formData.email }));
    if (res?.payload?.success) {
      setEmailForReset(formData.email);
      setResetStep(2);
      toast.success('OTP sent to your email');
    } else {
      toast.error(res?.payload?.message || 'Failed to send OTP');
    }
  };

  // Verify OTP → Step 2
  const handleVerifyOtp = async () => {
    if (!formData.otp) {
      toast.error('Please enter the OTP');
      return;
    }
    const res = await dispatch(verifyOtp({ email: emailForReset, otp: formData.otp }));
    if (res?.payload?.success) {
      setResetStep(3);
      toast.success('OTP verified. You can now set a new password.');
    } else {
      toast.error(res?.payload?.message || 'Invalid OTP');
    }
  };

  // Reset password → Step 3
  const handleResetPassword = async () => {
    if (!formData.password) {
      toast.error('Please enter your new password');
      return;
    }
    const res = await dispatch(resetPassword({ email: emailForReset, password: formData.password }));
    if (res?.payload?.success) {
      toast.success('Password reset successful. Please log in.');
      setResetStep(1);
      setFormData({});
    } else {
      toast.error(res?.payload?.message || 'Failed to reset password');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        {resetStep === 1 && (
          <>
            <h2 className="text-2xl font-bold mb-4">Login</h2>
            <CommonForm
              formControls={loginFormControls}
              formData={formData}
              setFormData={handleInputChange}
            />
            <button
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              onClick={handleLogin}
            >
              Login
            </button>
            <p
              className="text-sm text-blue-500 mt-4 cursor-pointer"
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </p>
            <p className="mt-4 text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-blue-500">Register</Link>
            </p>
          </>
        )}

        {resetStep === 2 && (
          <>
            <h2 className="text-2xl font-bold mb-4">Verify OTP</h2>
            <input
              type="text"
              placeholder="Enter OTP"
              className="w-full border p-2 rounded-lg mb-4"
              onChange={e => handleInputChange('otp', e.target.value)}
            />
            <button
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
              onClick={handleVerifyOtp}
            >
              Verify OTP
            </button>
            <p
              className="text-sm text-gray-500 mt-4 cursor-pointer"
              onClick={() => setResetStep(1)}
            >
              Back to Login
            </p>
          </>
        )}

        {resetStep === 3 && (
          <>
            <h2 className="text-2xl font-bold mb-4">Reset Password</h2>
            <input
              type="password"
              placeholder="Enter new password"
              className="w-full border p-2 rounded-lg mb-4"
              onChange={e => handleInputChange('password', e.target.value)}
            />
            <button
              className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
              onClick={handleResetPassword}
            >
              Reset Password
            </button>
            <p
              className="text-sm text-gray-500 mt-4 cursor-pointer"
              onClick={() => setResetStep(1)}
            >
              Back to Login
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthLogin;
