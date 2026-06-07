const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const {
  createVenue, getVenues, getVenueById, updateVenue, deleteVenue,
} = require("../controllers/venueController");

router.get("/", getVenues);
router.get("/:id", getVenueById);

// organiser or admin can manage venues
router.post("/", protect, role("organiser", "admin"), createVenue);
router.put("/:id", protect, role("organiser", "admin"), updateVenue);
router.delete("/:id", protect, role("organiser", "admin"), deleteVenue);

module.exports = router;