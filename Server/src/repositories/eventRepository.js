const Event = require("../models/Event");

// REPOSITORY PATTERN: the ONLY place that touches the Event model directly.
// Controllers call these methods and never write Mongoose queries themselves.
const POP = [
  { path: "organiser", select: "name email" },
  { path: "venue", select: "name address" },
];

const eventRepository = {
  // Populate after create so the response includes organiser/venue details.
  create: (data) => Event.create(data).then((doc) => doc.populate(POP)),
  findAll: () => Event.find().populate(POP),
  findById: (id) => Event.findById(id).populate(POP),
  update: (id, data) => Event.findByIdAndUpdate(id, data, { new: true }).populate(POP),
  remove: (id) => Event.findByIdAndDelete(id),
  addAttendee: (id, userId) =>
    Event.findByIdAndUpdate(id, { $addToSet: { attendees: userId } }, { new: true }).populate(POP),
};

module.exports = eventRepository;
