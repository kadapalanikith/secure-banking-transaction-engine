/**
 * @file controllers/transaction.controller.js
 * @description Handles transaction operations — peer-to-peer transfers and system-initiated initial funds.
 * Uses MongoDB transactions (sessions) for ACID-compliant double-entry ledger operations.
 */

const transactionModel = require("../models/transaction.model");
const ledgerModel = require("../models/ledger.model");
const emailService = require("../services/email.service");
const accountModel = require("../models/account.model");
const mongoose = require("mongoose");

/**
 * Create a peer-to-peer transaction between two accounts.
 * POST /api/transactions/
 *
 * @param {Object} req.body - { fromAccount, toAccount, amount, idempotencyKey }
 */
async function createTransaction(req, res) {
  // 1. Validate request body
  const { fromAccount, toAccount, amount, idempotencyKey } = req.body;

  if (!fromAccount || !toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({
      message: "fromAccount, toAccount, amount, and idempotencyKey are required",
    });
  }

  const fromUserAccount = await accountModel.findOne({ _id: fromAccount });
  const toUserAccount = await accountModel.findOne({ _id: toAccount });

  if (!fromUserAccount || !toUserAccount) {
    return res
      .status(404)
      .json({ message: "Invalid fromAccount or toAccount" });
  }

  // 2. Validate idempotency key — prevent duplicate transactions
  const isTransactionAlreadyExists = await transactionModel.findOne({
    idempotencyKey: idempotencyKey,
  });

  if (isTransactionAlreadyExists) {
    if (isTransactionAlreadyExists.status === "COMPLETED") {
      return res.status(200).json({
        message: "Transaction with this idempotencyKey already exists",
        transaction: isTransactionAlreadyExists,
      });
    }
    if (isTransactionAlreadyExists.status === "PENDING") {
      return res.status(202).json({
        message: "Transaction with this idempotencyKey is still pending",
        transaction: isTransactionAlreadyExists,
      });
    }
    if (isTransactionAlreadyExists.status === "FAILED") {
      return res.status(400).json({
        message: "Transaction with this idempotencyKey has failed",
        transaction: isTransactionAlreadyExists,
      });
    }
    if (isTransactionAlreadyExists.status === "REVERSED") {
      return res.status(400).json({
        message: "Transaction with this idempotencyKey has been reversed",
        transaction: isTransactionAlreadyExists,
      });
    }
  }

  // 3. Ensure both accounts are active
  if (fromUserAccount.status !== "ACTIVE" || toUserAccount.status !== "ACTIVE") {
    return res
      .status(400)
      .json({ message: "From or to account is not active" });
  }

  // 4. Check sender has sufficient balance (derived from ledger)
  const balance = await fromUserAccount.getBalance();

  if (balance < amount) {
    return res.status(400).json({
      message: `Insufficient balance current balance is ${balance} requested balance is ${amount}`,
    });
  }

  // 5. Execute transaction within a MongoDB session for atomicity
  let session;
  let transaction;
  try {
    session = await mongoose.startSession();
    session.startTransaction();

    transaction = (
      await transactionModel.create(
        [
          {
            fromAccount,
            toAccount,
            amount,
            idempotencyKey,
            status: "PENDING",
          },
        ],
        { session }
      )
    )[0];

    // Debit the sender
    await ledgerModel.create(
      [
        {
          account: fromAccount,
          amount: amount,
          transaction: transaction._id,
          type: "DEBIT",
        },
      ],
      { session }
    );

    // Simulate processing delay (for demonstration purposes)
    await new Promise((resolve) => setTimeout(resolve, 15 * 1000));

    // Credit the receiver
    await ledgerModel.create(
      [
        {
          account: toAccount,
          amount: amount,
          transaction: transaction._id,
          type: "CREDIT",
        },
      ],
      { session }
    );

    // Mark transaction as completed
    await transactionModel.findOneAndUpdate(
      { _id: transaction._id },
      { status: "COMPLETED" },
      { session }
    );

    await session.commitTransaction();
  } catch (err) {
    if (session) {
      await session.abortTransaction();
    }
    console.error("Transaction error:", err);
    return res.status(500).json({
      message: "Transaction failed and was rolled back",
      error: err.message,
    });
  } finally {
    if (session) {
      session.endSession();
    }
  }

  // 6. Send email notification (non-blocking)
  try {
    await emailService.sendTransactionEmail(
      req.user.email,
      req.user.name,
      amount,
      toUserAccount._id
    );
  } catch (emailErr) {
    console.error("Failed to send transaction email:", emailErr);
  }

  return res.status(201).json({
    message: "Transaction created successfully",
    transaction: transaction,
  });
}

/**
 * Create a system-initiated initial funds transaction (e.g. seed money).
 * POST /api/transactions/system/initial-funds
 *
 * @param {Object} req.body - { toAccount, amount, idempotencyKey }
 */
async function createInitialFundsTransaction(req, res) {
  const { toAccount, amount, idempotencyKey } = req.body;

  if (!toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({
      message: "toAccount, amount, and idempotencyKey are required Missing fields",
    });
  }

  const toUserAccount = await accountModel.findOne({ _id: toAccount });

  if (!toUserAccount) {
    return res.status(404).json({ message: "invalid toAccount" });
  }

  const fromUserAccount = await accountModel.findOne({ user: req.user._id });

  if (!fromUserAccount) {
    return res.status(404).json({ message: "System user account not found" });
  }

  let session;
  try {
    session = await mongoose.startSession();
    session.startTransaction();

    const transaction = new transactionModel({
      fromAccount: fromUserAccount._id,
      toAccount,
      amount,
      idempotencyKey,
      status: "PENDING",
    });

    // Debit system account
    await ledgerModel.create(
      [
        {
          account: fromUserAccount._id,
          amount: amount,
          transaction: transaction._id,
          type: "DEBIT",
        },
      ],
      { session }
    );

    // Credit target account
    await ledgerModel.create(
      [
        {
          account: toUserAccount._id,
          amount: amount,
          transaction: transaction._id,
          type: "CREDIT",
        },
      ],
      { session }
    );

    transaction.status = "COMPLETED";
    await transaction.save({ session });

    await session.commitTransaction();

    return res.status(201).json({
      message: "Initial funds transaction created successfully",
      transaction: transaction,
    });
  } catch (err) {
    if (session) {
      await session.abortTransaction();
    }
    console.error("Initial funds transaction error:", err);
    return res.status(500).json({
      message: "Initial funds transaction failed",
      error: err.message,
    });
  } finally {
    if (session) {
      session.endSession();
    }
  }
}

module.exports = { createTransaction, createInitialFundsTransaction };
