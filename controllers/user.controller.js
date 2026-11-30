import User from "../models/user.schema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendResetEmail } from "../services/email.service.js";

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const alreadyRegistered = await User.findOne({ email });
    if (alreadyRegistered) {
      return res.status(409).json({
        message: "Email already Registered",
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashPassword,
    });
    return res.status(200).json({
      message: "User Login Successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "inavlid password",
      });
    }
    return res.status(200).json({
      message: "login success",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

export const forgot = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "10m",
    });

    await sendResetEmail(user.email, token);

    return res.status(201).json({
      message: "reset link sent successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
export const verifytoken = async (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  console.log(token);
  try {
    if (!token) {
      return res.status(401).json({
        message: "token is missing",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }
    return res.status(200).json({
      message: "token verified successfully",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

export const changepassword = async (req, res) => {
  const { newpassword } = req.body;
  const token = req.headers.authorization?.split(" ")[1];
  try {
    if (!token) {
      return res.status(401).json({
        message: "token is missing",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    const hashPassword = await bcrypt.hash(newpassword, 10);
    user.password = hashPassword;
    await user.save();
    return res.status(200).json({
      message: "password changed successfully",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
}
