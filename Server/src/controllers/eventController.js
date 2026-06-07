const eventRepository = require("../repositories/eventRepository");
const User = require("../models/User");
const notificationService = require("../services/notificationService"); // singleton

// POST /api/events  (organiser)
const createEvent = async (req, res) => {
  const { title, description, date, location, capacity, venue } = req.body;
  if (!title || !description || !date || !location || !capacity) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const event = await eventRepository.create({
    title, description, date, location, capacity, venue,
    organiser: req.user.id, // identity from the verified token
  });
  res.status(201).json(event);
};

// GET /api/events  (public)
const getEvents = async (req, res) => {
  res.status(200).json(await eventRepository.findAll());
};

// GET /api/events/:id
const getEventById = async (req, res) => {
  const event = await eventRepository.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });
  res.status(200).json(event);
};

// PUT /api/events/:id  (owner organiser) — notifies attendees
const updateEvent = async (req, res) => {
  const event = await eventRepository.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });
  if (event.organiser._id.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not authorized to edit this event" });
  }
  const updated = await eventRepository.update(req.params.id, req.body);

  // Notify every registered attendee of the change (singleton service).
  const attendees = await User.find({ _id: { $in: event.attendees } });
  attendees.forEach((a) =>
    notificationService.send(a.pushSubscription, {
      title: "Event Updated", body: `"${event.title}" has been updated.`,
    })
  );

  res.status(200).json(updated);
};

// DELETE /api/events/:id  (owner organiser)
const deleteEvent = async (req, res) => {
  const event = await eventRepository.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });
  if (event.organiser._id.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not authorized to delete this event" });
  }
  await eventRepository.remove(req.params.id);
  res.status(200).json({ message: "Event deleted" });
};

// POST /api/events/:id/register  (attendee) — registration feature
const registerForEvent = async (req, res) => {
  const event = await eventRepository.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });
  if (event.attendees.length >= event.capacity) {
    return res.status(400).json({ message: "Event is full" });
  }
  const updated = await eventRepository.addAttendee(req.params.id, req.user.id);

  // Confirmation push to the attendee.
  const user = await User.findById(req.user.id);
  notificationService.send(user.pushSubscription, {
    title: "Registration Confirmed", body: `You are registered for "${event.title}".`,
  });

  res.status(200).json({ message: "Registered", event: updated });
};

module.exports = {
  createEvent, getEvents, getEventById, updateEvent, deleteEvent, registerForEvent,
};