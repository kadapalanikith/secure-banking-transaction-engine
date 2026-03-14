/**
 * @file server.js
 * @description Entry point for the Backend Ledger API server.
 * Loads environment variables, connects to MongoDB, and starts the Express server.
 */

require("dotenv").config();
const connectToDB = require("./src/config/db");
const app = require("./src/app");

const PORT = process.env.PORT || 3000;

connectToDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} in ${process.env.NODE_ENV || "development"} mode`);
});
