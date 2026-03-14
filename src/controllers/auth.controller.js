/**
 * @file controllers/auth.controller.js
 * @description Handles user authentication — registration, login, and logout.
 */

const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const emailService = require("../services/email.service");
const tokenBlackListModel = require("../models/blackList.model");

/**
 * Register a new user.
 * POST /api/auth/register
 *
 * @param {Object} req.body - { email, password, name }
 */
async function userRegisterController(req, res) {
  try {
    const { email, password, name } = req.body;

    const isExists = await userModel.findOne({ email: email });

    if (isExists) {
      return res
        .status(422)
        .json({ message: "User already exists", status: "failed" });
    }

    const user = await userModel.create({ email, password, name });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });

    res.cookie("token", token);

    // Send welcome email (non-blocking — don't await to avoid delaying response)
    emailService.sendRegistrationEmail(user.email, user.name).catch((err) => {
      console.error("Failed to send registration email:", err);
    });

    res.status(201).json({
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Internal server error", status: "failed" });
  }
}

/**
 * Authenticate an existing user.
 * POST /api/auth/login
 *
 * @param {Object} req.body - { email, password }
 */
async function userLoginController(req, res) {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
      return res
        .status(401)
        .json({ message: "User not found", status: "failed" });
    }

    const isValidPassword = await user.comparePassword(password);

    if (!isValidPassword) {
      return res
        .status(401)
        .json({ message: "Invalid credentials", status: "failed" });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });

    res.cookie("token", token);

    res.status(200).json({
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
      },
      token,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Internal server error", status: "failed" });
  }
}

/**
 * Logout the current user by blacklisting their token.
 * POST /api/auth/logout
 */
async function userLogoutController(req, res) {
  try {
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

    if (token) {
      await tokenBlackListModel
        .create({ token: token })
        .catch((err) => {
          // Ignore duplicate token errors (token already blacklisted)
          if (err.code !== 11000) throw err;
        });
    }

    res.clearCookie("token");
    return res.status(200).json({ message: "User logout successfully" });
  } catch (err) {
    console.error("Logout error:", err);
    return res.status(500).json({ message: "Internal server error", status: "failed" });
  }
}

module.exports = { userRegisterController, userLoginController, userLogoutController };
