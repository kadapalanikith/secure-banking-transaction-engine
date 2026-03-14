/**
 * @file utils/constants.js
 * @description Application-wide constants and configuration values.
 */

module.exports = {
  // JWT token expiry duration
  JWT_EXPIRY: "3d",

  // Token blacklist TTL (in seconds) — matches JWT expiry
  TOKEN_BLACKLIST_TTL: 60 * 60 * 24 * 3, // 3 days

  // Transaction statuses
  TRANSACTION_STATUS: {
    PENDING: "PENDING",
    COMPLETED: "COMPLETED",
    FAILED: "FAILED",
    REVERSED: "REVERSED",
  },

  // Account statuses
  ACCOUNT_STATUS: {
    ACTIVE: "ACTIVE",
    FROZEN: "FROZEN",
    CLOSED: "CLOSED",
  },

  // Ledger entry types
  LEDGER_TYPE: {
    DEBIT: "DEBIT",
    CREDIT: "CREDIT",
  },
};
