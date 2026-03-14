/**
 * @file services/email.service.js
 * @description Email service using Nodemailer with Gmail OAuth2.
 * Provides functions to send registration, transaction, and failure emails.
 */

const nodemailer = require("nodemailer");

/**
 * Create a reusable transporter using Gmail OAuth2 credentials.
 * Credentials are loaded from environment variables.
 */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration on startup
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Error connecting to email server:", error.message);
  } else {
    console.log("✅ Email server is ready to send messages");
  }
});

/**
 * Send an email via the configured transporter.
 * @param {string} to      - Recipient email address.
 * @param {string} subject  - Email subject line.
 * @param {string} text     - Plain text body.
 * @param {string} html     - HTML body.
 */
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Backend Ledger" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

/**
 * Send a welcome email after user registration.
 * @param {string} userEmail - The new user's email address.
 * @param {string} name      - The new user's name.
 */
async function sendRegistrationEmail(userEmail, name) {
  const subject = "Welcome to Backend Ledger!";
  const text = `Hi ${name},\n\nWelcome to Backend Ledger! We're excited to have you on board.\n\nBest regards,\nThe Backend Ledger Team`;
  const html = `
    <p>Hi ${name},</p>
    <p>Welcome to Backend Ledger! We're excited to have you on board.</p>
    <p>Best regards,<br>The Backend Ledger Team</p>
  `;

  await sendEmail(userEmail, subject, text, html);
}

/**
 * Send a transaction success notification email.
 * @param {string} userEmail  - The sender's email address.
 * @param {string} name       - The sender's name.
 * @param {number} amount     - The transaction amount.
 * @param {string} toAccount  - The recipient account ID.
 */
async function sendTransactionEmail(userEmail, name, amount, toAccount) {
  const subject = "Transaction Alert from Backend Ledger";
  const text = `Hi ${name},\n\nA transaction of amount ${amount} has been made to account ${toAccount}.\n\nBest regards,\nThe Backend Ledger Team`;
  const html = `
    <p>Hi ${name},</p>
    <p>A transaction of amount <strong>${amount}</strong> has been made to account <strong>${toAccount}</strong>.</p>
    <p>Best regards,<br>The Backend Ledger Team</p>
  `;

  await sendEmail(userEmail, subject, text, html);
}

/**
 * Send a transaction failure notification email.
 * @param {string} userEmail  - The sender's email address.
 * @param {string} name       - The sender's name.
 * @param {number} amount     - The transaction amount.
 * @param {string} toAccount  - The recipient account ID.
 */
async function sendTransactionFailureEmail(userEmail, name, amount, toAccount) {
  const subject = "Transaction Failed - Backend Ledger";
  const text = `Hi ${name},\n\nA transaction of amount ${amount} to account ${toAccount} has failed.\n\nBest regards,\nThe Backend Ledger Team`;
  const html = `
    <p>Hi ${name},</p>
    <p>A transaction of amount <strong>${amount}</strong> to account <strong>${toAccount}</strong> has failed.</p>
    <p>Best regards,<br>The Backend Ledger Team</p>
  `;

  await sendEmail(userEmail, subject, text, html);
}

module.exports = { sendRegistrationEmail, sendTransactionEmail, sendTransactionFailureEmail };
