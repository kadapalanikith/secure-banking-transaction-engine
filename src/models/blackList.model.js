/**
 * @file models/blackList.model.js
 * @description Mongoose schema and model for blacklisted JWT tokens.
 * Tokens are automatically expired (TTL index) after 3 days to match JWT expiry.
 */

const mongoose = require("mongoose");

const tokenBlackListSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "Token is required to blacklist"],
      unique: [true, "Token is already blacklisted"],
    },
  },
  {
    timestamps: true,
  }
);

// TTL index: automatically delete blacklisted tokens after 3 days
tokenBlackListSchema.index(
  { createdAt: 1 },
  {
    expireAfterSeconds: 60 * 60 * 24 * 3, // 3 days
  }
);

const tokenBlackListModel = mongoose.model("TokenBlackList", tokenBlackListSchema);

module.exports = tokenBlackListModel;
