/**
 * @file routes/transaction.routes.js
 * @description Express router for transaction endpoints.
 * Includes peer-to-peer transfer and system-level initial funds routes.
 */

const express = require("express");
const transactionController = require("../controllers/transaction.controller");
const authMiddleware = require("../middleware/auth.middleware");

const transactionRoutes = express.Router();

/**
 * @route   POST /api/transactions/
 * @desc    Create a new peer-to-peer transaction
 * @access  Private (requires auth)
 */
transactionRoutes.post(
  "/",
  authMiddleware.authMiddleware,
  transactionController.createTransaction
);

/**
 * @route   POST /api/transactions/system/initial-funds
 * @desc    Create an initial funds transaction (system user only)
 * @access  Private (requires system user auth)
 */
transactionRoutes.post(
  "/system/initial-funds",
  authMiddleware.authSystemUserMiddleware,
  transactionController.createInitialFundsTransaction
);

module.exports = transactionRoutes;
