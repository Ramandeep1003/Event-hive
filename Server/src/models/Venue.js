const mongoose = require("mongoose");

const venueSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, required: true },
    capacity: { type: Number, required: true, min: 1 },
    facilities: [String],
    price: { type: Number, required: true, min: 0 },
    available: { type: Boolean, default: true },
    manager: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Venue", venueSchema);