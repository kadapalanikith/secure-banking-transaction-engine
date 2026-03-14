/**
 * @file config/db.js
 * @description MongoDB connection handler using Mongoose.
 * Reads the connection string from the MONGO_URI environment variable.
 */

const mongoose = require("mongoose");

/**
 * Establishes a connection to MongoDB.
 * Logs the connection status and exits the process on failure.
 */
function connectToDB() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("✅ Connected to MongoDB successfully");
    })
    .catch((err) => {
      console.error("❌ Error connecting to MongoDB:", err.message);
      process.exit(1);
    });
}

module.exports = connectToDB;
