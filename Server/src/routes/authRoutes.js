const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const { register, login, subscribe } = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.put("/subscribe", protect, subscribe); // must be logged in to save subscription

module.exports = router;