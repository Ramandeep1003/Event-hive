const venueRepository = require("../repositories/venueRepository");

const createVenue = async (req, res) => {
  const { name, address, capacity, facilities, price } = req.body;
  if (!name || !address || !capacity || price == null) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const venue = await venueRepository.create({
    name, address, capacity, facilities, price, manager: req.user.id,
  });
  res.status(201).json(venue);
};

const getVenues = async (req, res) => {
  res.status(200).json(await venueRepository.findAll());
};

const getVenueById = async (req, res) => {
  const venue = await venueRepository.findById(req.params.id);
  if (!venue) return res.status(404).json({ message: "Venue not found" });
  res.status(200).json(venue);
};

const updateVenue = async (req, res) => {
  const venue = await venueRepository.findById(req.params.id);
  if (!venue) return res.status(404).json({ message: "Venue not found" });
  if (venue.manager._id.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not authorized to edit this venue" });
  }
  res.status(200).json(await venueRepository.update(req.params.id, req.body));
};

const deleteVenue = async (req, res) => {
  const venue = await venueRepository.findById(req.params.id);
  if (!venue) return res.status(404).json({ message: "Venue not found" });
  if (venue.manager._id.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not authorized to delete this venue" });
  }
  await venueRepository.remove(req.params.id);
  res.status(200).json({ message: "Venue deleted" });
};

module.exports = { createVenue, getVenues, getVenueById, updateVenue, deleteVenue };