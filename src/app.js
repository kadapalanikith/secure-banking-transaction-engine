/**
 * @file app.js
 * @description Express application setup and middleware configuration.
 * Registers global middleware and mounts all API route handlers.
 */

const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

// ──────────────────────────────────────────────
// Global Middleware
// ──────────────────────────────────────────────

app.use(express.json());
app.use(cookieParser());

// ──────────────────────────────────────────────
// Route Imports
// ──────────────────────────────────────────────

const authRoutes = require("./routes/auth.routes");
const accountRoutes = require("./routes/account.routes");
const transactionRoutes = require("./routes/transaction.routes");

// ──────────────────────────────────────────────
// API Routes
// ──────────────────────────────────────────────

app.use("/api/auth", authRoutes);
app.use("/api/accounts", accountRoutes);
app.use("/api/transactions", transactionRoutes);

// ──────────────────────────────────────────────
// Health Check Endpoint
// ──────────────────────────────────────────────

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

// ──────────────────────────────────────────────
// Test Endpoint
// ──────────────────────────────────────────────

app.get("/", (req, res) => {
  res.send("Server is up and running!");
});

module.exports = app;
