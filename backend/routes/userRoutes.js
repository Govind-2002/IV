const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// GET user profile by ID (or use auth middleware to extract it from token)
router.get("/:id", userController.getUserProfile);

// Update user
router.put('/:id', userController.updateUserProfile);

module.exports = router;
