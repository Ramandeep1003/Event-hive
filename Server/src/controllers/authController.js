const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const userFactory = require("../utils/userFactory");

// Sign a JWT carrying id + role. Role in the token = RBAC checks need no DB lookup.
const generateToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

// POST /api/auth/register
const register = async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "Email already in use" });

  // Hash password — never store plain text.
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(password, salt);

  // Factory builds the user object (applies role rules).
  const userData = userFactory.create({ name, email, password: hashed, role });
  const user = await User.create(userData);

  res.status(201).json({
    id: user._id, name: user.name, email: user.email, role: user.role,
    token: generateToken(user),
  });
};

// POST /api/auth/login
const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" }); // same msg = no email enumeration

  res.status(200).json({
    id: user._id, name: user.name, email: user.email, role: user.role,
    token: generateToken(user),
  });
};

// PUT /api/auth/subscribe  — save a browser's push subscription (protected)
const subscribe = async (req, res) => {
  await User.findByIdAndUpdate(req.user.id, { pushSubscription: req.body });
  res.status(200).json({ message: "Subscribed to notifications" });
};

module.exports = { register, login, subscribe };