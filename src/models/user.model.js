/**
 * @file models/user.model.js
 * @description Mongoose schema and model for User documents.
 * Handles password hashing on save and password comparison for authentication.
 */

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please fill a valid email address",
      ],
      unique: [true, "Email already exists"],
    },
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
      select: false, // Exclude from queries by default for security
    },
    systemUser: {
      type: Boolean,
      default: false,
      immutable: true,
      select: false, // Hidden field — only exposed when explicitly selected
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Pre-save hook — hash the password before storing it in the database.
 */
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }
  const hash = await bcrypt.hash(this.password, 10);
  this.password = hash;
  return;
});

/**
 * Compare a candidate password with the stored hashed password.
 * @param {string} password - The plaintext password to compare.
 * @returns {Promise<boolean>} True if the passwords match.
 */
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const User = mongoose.model("user", userSchema);

module.exports = User;
