const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    capacity: { type: Number, required: true, min: 1 },
    organiser: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    venue: { type: mongoose.Schema.Types.ObjectId, ref: "Venue" },
    attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // for registration
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);