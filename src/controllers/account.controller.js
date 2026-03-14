/**
 * @file controllers/account.controller.js
 * @description Handles bank account operations — creation, listing, and balance inquiry.
 */

const accountModel = require("../models/account.model");

/**
 * Create a new bank account for the authenticated user.
 * POST /api/accounts/
 */
async function createAccountController(req, res) {
  try {
    const user = req.user;

    const account = await accountModel.create({
      user: user._id,
    });

    return res.status(201).json({ account });
  } catch (err) {
    console.error("Create account error:", err);
    return res.status(500).json({ message: "Internal server error", status: "failed" });
  }
}

/**
 * Get all accounts belonging to the authenticated user.
 * GET /api/accounts/
 */
async function getUserAccountsController(req, res) {
  try {
    const account = await accountModel.find({ user: req.user._id });

    return res.status(200).json({ account });
  } catch (err) {
    console.error("Get user accounts error:", err);
    return res.status(500).json({ message: "Internal server error", status: "failed" });
  }
}

/**
 * Get the balance for a specific account.
 * GET /api/accounts/balance/:accountId
 */
async function getAccountBalanceController(req, res) {
  try {
    const { accountId } = req.params;
    const account = await accountModel.findOne({ _id: accountId, user: req.user._id });

    if (!account) {
      return res.status(404).json({ message: "Account not found", status: "failed" });
    }

    const balance = await account.getBalance();

    return res.status(200).json({ accountId: account._id, balance: balance });
  } catch (err) {
    console.error("Get account balance error:", err);
    return res.status(500).json({ message: "Internal server error", status: "failed" });
  }
}

module.exports = { createAccountController, getUserAccountsController, getAccountBalanceController };
