const mongoose = require("mongoose");
require("dotenv").config();

let mongodInstance = null;

const connectDB = async () => {
  console.log("[DB] Starting database connection...");
  let uri = process.env.MONGO_URI || process.env.MONGODB_URI;

  // If no external URI provided, start an in-memory MongoDB for dev/testing
  if (!uri) {
    console.log("[DB] No MONGO_URI set, starting in-memory MongoDB...");
    try {
      const { MongoMemoryServer } = require("mongodb-memory-server");
      console.log("[DB] Creating MongoMemoryServer instance...");
      mongodInstance = await MongoMemoryServer.create();
      uri = mongodInstance.getUri();
      console.log("[DB] In-memory MongoDB URI:", uri);
    } catch (err) {
      console.error(
        "Failed to start in-memory MongoDB. Please set MONGO_URI.",
        err
      );
      process.exit(1);
    }
  } else {
    console.log("[DB] Using provided MONGO_URI");
  }

  try {
    console.log("[DB] Connecting to MongoDB...");
    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed", err.message);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongodInstance) await mongodInstance.stop();
};

module.exports = connectDB;
