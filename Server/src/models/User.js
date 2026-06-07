const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["attendee", "organiser", "admin"], // RBAC roles
      default: "attendee",
    },
    permissions: [String],            // set for admins by the factory
    pushSubscription: { type: Object }, // stored when user enables push notifications
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);