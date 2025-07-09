const User = require("../models/User");

/*
 * @desc Get a user's profile by ID
 * @route GET /api/v1/users/:id
 * @access Protected (or public, depending on your auth design)
 */
exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId).select("-password"); // exclude password
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error("❌ Error fetching user:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

/*
 * @desc Update a user's profile
 * @route PUT /api/v1/users/:id
 * @access Public (or Auth-Protected if using auth)
 */
exports.updateUserProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const updates = {
      username: req.body.username,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
      name: {
        firstName: req.body.name?.firstName,
        lastName: req.body.name?.lastName,
      }
    };

    const updatedUser = await User.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error updating user profile:", error);
    res.status(500).json({ error: "Server error" });
  }
};
