
import * as UserModule from "../../models/User.js";
const User = UserModule.default;

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const otpStore = {};

const isValidEmailSyntax = (em) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(em || "").trim());

const isStrongPassword = (pw) =>
  typeof pw === "string" &&
  pw.length >= 8 &&
  /[a-z]/.test(pw) &&
  /[A-Z]/.test(pw) &&
  /\d/.test(pw) &&
  /[@$!%*?&#^()_\-+={}[\]|;:'",.<>/~`]/.test(pw);

const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const errors = {};

  if (!normalizedEmail) {
    errors.email = "Email is required.";
  } else if (!isValidEmailSyntax(normalizedEmail)) {
    errors.email = "Email format is invalid.";
  } else {
    const parts = normalizedEmail.split("@");
    const local = parts[0] || "";
    const domain = parts[1] || "";
    if (domain !== "gmail.com") {
      errors.email = "Only gmail.com addresses are allowed for registration.";
    } else if (local.length < 1) {
      errors.email = "Email must include at least one character before @gmail.com.";
    } else if (!/[A-Za-z]/.test(local)) {
      errors.email = "Email local part must include at least one letter before @gmail.com.";
    }
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (!isStrongPassword(password)) {
    errors.password =
      "Password must be at least 8 characters and include uppercase, lowercase, number and special character.";
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, message: "Validation failed.", errors });
  }

  try {
    const checkUser = await User.findOne({ email: normalizedEmail });
    if (checkUser) {
      return res.status(400).json({
        success: false,
        message: "Validation failed.",
        errors: { email: "Email is already registered." },
      });
    }

    const hashPassword = await bcrypt.hash(password, 12);
    const newUser = new User({
      username: String(username || "").trim(),
      email: normalizedEmail,
      password: hashPassword,
    });

    await newUser.save();

    return res.status(201).json({
      success: true,
      message: "User registered successfully.",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials.",
      });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role, userName: user.username },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 7,
      sameSite: "None",
      secure: true,
    });

    return res.status(200).json({
      success: true,
      email: user.email,
      role: user.role,
      message: "Login successful",
      userName: user.username,
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "None",
    secure: true,
  });

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
      req.user = decoded;
      return next();
    } catch (err) {
      console.error("Auth verify error:", err);
      if (err && err.name === "TokenExpiredError") {
        res.clearCookie("token", {
          httpOnly: true,
          sameSite: "None",
          secure: true,
        });
        return res.status(401).json({
          success: false,
          message: "Token expired",
          expiredAt: err.expiredAt,
        });
      }
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
  } catch (err) {
    console.error("Auth middleware error:", err);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};


const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[email] = { otp, expires: Date.now() + 10 * 60 * 1000 };

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP for Password Reset",
      text: `Your OTP is: ${otp}`,
    });
    return res.json({ success: true, message: "OTP sent to your email." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Failed to send OTP." });
  }
};

const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  const record = otpStore[email];
  if (!record || record.otp !== otp || Date.now() > record.expires) {
    return res.status(400).json({ success: false, message: "Invalid or expired OTP." });
  }
  return res.json({ success: true, message: "OTP verified." });
};

const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  const record = otpStore[email];
  if (!record || record.otp !== otp || Date.now() > record.expires) {
    return res.status(400).json({ success: false, message: "Invalid or expired OTP." });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: "User not found." });
    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();
    delete otpStore[email];
    return res.json({ success: true, message: "Password reset successful." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Failed to reset password." });
  }
};

export {
  registerUser,
  loginUser,
  logoutUser,
  authMiddleware,
  forgotPassword,
  verifyOtp,
  resetPassword,
};