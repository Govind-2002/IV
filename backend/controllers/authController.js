const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Artist=require("./../models/Artist")

// -------------------------
// @desc    Register a new artist
// @route   POST /api/v1/auth/signup
// @access  Public
exports.signup = async (req, res) => {
  try {
    console.log(req.body);
    const {
      username, email, password,
      category, phone, city, state, budget,
      performAbroad, performPanIndia, preferredLocations
    } = req.body;

    const existing = await Artist.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: "Artist already exists with this email" });
    }

    const newArtist = new Artist({
      username,
      email: email.toLowerCase(),
      password, // plain password (will be hashed by schema middleware)
      category,
      phone,
      city,
      state,
      budget,
      performAbroad,
      performPanIndia,
      preferredLocations
    });

    const savedArtist = await newArtist.save();

    return res.status(201).json({
      message: "Artist registered successfully",
      user: {
        id: savedArtist._id,
        username: savedArtist.username,
        email: savedArtist.email,
        role: savedArtist.role
      }
    });
  } catch (err) {
    console.error("❌ Artist Signup Error:", err);
    return res.status(500).json({ message: "Server error during signup", error: err.message });
  }
};


// -------------------------
// @desc    Artist Login
// @route   POST /api/v1/auth/login
// @access  Public



exports.login = async (req, res) => {
  console.log("🎨 Artist Login Attempt:", req.body);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email, password } = req.body;

    const user = await Artist.findOne({ email: email.toLowerCase(), role: "artist" });
    if (!user) {
      return res.status(404).json({ message: "Artist not found with this email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error("❌ Artist Login Error:", err);
    return res.status(500).json({ message: "Server error during login", error: err.message });
  }
};

// -------------------------
// @desc    Register a new user
// @route   POST /api/v1/auth/signup-user
// @access  Public
exports.userSignup = async (req, res) => {
  console.log(" User Signup Request:", req.body);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { username, email,phone, password } = req.body;

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email: email.toLowerCase(),
      phone,
      password: hashedPassword,
      role: "user"
    });

    const savedUser = await newUser.save();
    console.log("✅ User saved:", savedUser);

    return res.status(201).json({
      message: "User registered successfully",
      user: {
        id: savedUser._id,
        username: savedUser.username,
        email: savedUser.email,
        phone: savedUser.phone,
        role: savedUser.role
      }
    });
  } catch (err) {
    console.error("❌ User Signup Error:", err);
    return res.status(500).json({ message: "Server error during user signup", error: err.message });
  }
};



// -------------------------
// @desc    Login a user
// @route   POST /api/v1/auth/login-user
// @access  Public
exports.userLogin = async (req, res) => {
  console.log("👤 User Login Attempt:", req.body);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase(), role: "user" });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    return res.status(200).json({
      message: "User login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error("❌ User Login Error:", err);
    return res.status(500).json({ message: "Server error during user login", error: err.message });
  }
};





