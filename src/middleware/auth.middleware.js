/**
 * @file middleware/auth.middleware.js
 * @description Authentication middleware for protecting routes.
 * - authMiddleware: Validates JWT and attaches user to request.
 * - authSystemUserMiddleware: Same as above, but also verifies the user is a system user.
 */

const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const tokenBlackListModel = require("../models/blackList.model");

/**
 * Standard authentication middleware.
 * Extracts JWT from cookies or Authorization header, validates it,
 * checks against the blacklist, and attaches the user to req.user.
 */
async function authMiddleware(req, res, next) {
  try {
    const token =
      req.cookies?.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized", status: "failed" });
    }

    const isBlacklisted = await tokenBlackListModel.findOne({ token });

    if (isBlacklisted) {
      return res
        .status(401)
        .json({ message: "Unauthorized access, token is invalid" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.userId);

    if (!user) {
      return res
        .status(401)
        .json({ message: "Unauthorized", status: "failed" });
    }

    req.user = user;

    return next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized", status: "failed" });
  }
}

/**
 * System user authentication middleware.
 * Validates JWT like authMiddleware, but additionally verifies
 * that the user has the systemUser flag set to true.
 */
async function authSystemUserMiddleware(req, res, next) {
  try {
    const token =
      req.cookies?.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorised access token is missing" });
    }

    const isBlacklisted = await tokenBlackListModel.findOne({ token });

    if (isBlacklisted) {
      return res
        .status(401)
        .json({ message: "Unauthorized access, token is invalid" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.userId).select("+systemUser");

    if (!user) {
      return res
        .status(401)
        .json({ message: "Unauthorized", status: "failed" });
    }

    if (!user.systemUser) {
      return res
        .status(401)
        .json({ message: "Forbidden Access not a system user" });
    }

    req.user = user;

    return next();
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Unauthorized Access token is invalid" });
  }
}

module.exports = { authMiddleware, authSystemUserMiddleware };
