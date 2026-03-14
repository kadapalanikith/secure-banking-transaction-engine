/**
 * @file routes/account.routes.js
 * @description Express router for account management endpoints.
 * All routes are protected by authentication middleware.
 */

const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const accountController = require("../controllers/account.controller");

const router = express.Router();

/**
 * @route   POST /api/accounts/
 * @desc    Create a new bank account for the authenticated user
 * @access  Private (requires auth)
 */
router.post(
  "/",
  authMiddleware.authMiddleware,
  accountController.createAccountController
);

/**
 * @route   GET /api/accounts/
 * @desc    Get all accounts belonging to the authenticated user
 * @access  Private (requires auth)
 */
router.get(
  "/",
  authMiddleware.authMiddleware,
  accountController.getUserAccountsController
);

/**
 * @route   GET /api/accounts/balance/:accountId
 * @desc    Get the balance for a specific account
 * @access  Private (requires auth)
 */
router.get(
  "/balance/:accountId",
  authMiddleware.authMiddleware,
  accountController.getAccountBalanceController
);

module.exports = router;
