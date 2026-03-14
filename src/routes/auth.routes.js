/**
 * @file routes/auth.routes.js
 * @description Express router for authentication endpoints.
 * Handles user registration, login, and logout.
 */

const express = require("express");
const authController = require("../controllers/auth.controller");

const router = express.Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post("/register", authController.userRegisterController);

/**
 * @route   POST /api/auth/login
 * @desc    Login an existing user
 * @access  Public
 */
router.post("/login", authController.userLoginController);

/**
 * @route   POST /api/auth/logout
 * @desc    Logout the current user (blacklists the JWT token)
 * @access  Public
 */
router.post("/logout", authController.userLogoutController);

module.exports = router;
