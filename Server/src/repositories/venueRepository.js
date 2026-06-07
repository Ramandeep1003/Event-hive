const Venue = require("../models/Venue");

const venueRepository = {
  create: (data) => Venue.create(data),
  findAll: () => Venue.find().populate("manager", "name email"),
  findById: (id) => Venue.findById(id).populate("manager", "name email"),
  update: (id, data) => Venue.findByIdAndUpdate(id, data, { returnDocument: "after" }),
  remove: (id) => Venue.findByIdAndDelete(id),
};

module.exports = venueRepository;