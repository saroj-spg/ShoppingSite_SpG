import express from 'express';
import {registerUser,loginUser,logoutUser,authMiddleware,forgotPassword,verifyOtp,resetPassword} from '../../controllers/auth/auth-controller.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/logout', logoutUser);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOtp);
router.post('/reset-password', resetPassword);

router.get('/check-auth', authMiddleware, (req, res) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    message: 'Authenticated user!',
    user,
  });
});

export default router;
