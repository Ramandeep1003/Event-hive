const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const {
  createEvent, getEvents, getEventById, updateEvent, deleteEvent, registerForEvent,
} = require("../controllers/eventController");

// Public reads
router.get("/", getEvents);
router.get("/:id", getEventById);

// Organiser-only writes (chain: token check -> role check -> controller)
router.post("/", protect, role("organiser"), createEvent);
router.put("/:id", protect, role("organiser"), updateEvent);
router.delete("/:id", protect, role("organiser"), deleteEvent);

// Attendee registration
router.post("/:id/register", protect, role("attendee"), registerForEvent);

module.exports = router;