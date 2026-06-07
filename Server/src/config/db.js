const mongoose = require("mongoose");

// Connects to MongoDB. Exported as a function so server.js can await it on startup.
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); // fail fast — no point running an API with no DB
  }
};

module.exports = connectDB;