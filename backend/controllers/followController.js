const Follow = require('../models/Follow');

// @desc    Follow an artist
// @route   POST /api/v1/follow
exports.followArtist = async (req, res) => {
  try {
    const { followerId, followingId } = req.body;

    if (followerId === followingId) {
      return res.status(400).json({ message: "You cannot follow yourself." });
    }

    const newFollow = await Follow.create({ followerId, followingId });

    return res.status(201).json({
      message: "Followed successfully",
      follow: newFollow
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Already following" });
    }
    console.error("❌ Follow Error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @desc    Unfollow an artist
// @route   DELETE /api/v1/follow
exports.unfollowArtist = async (req, res) => {
  try {
    const { followerId, followingId } = req.body;

    const deleted = await Follow.findOneAndDelete({ followerId, followingId });

    if (!deleted) {
      return res.status(404).json({ message: "Follow relationship not found" });
    }

    return res.status(200).json({ message: "Unfollowed successfully" });
  } catch (err) {
    console.error("❌ Unfollow Error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @desc    Get all followers of an artist
// @route   GET /api/v1/follow/followers/:id
exports.getFollowers = async (req, res) => {
  try {
    const { id } = req.params;
    const followers = await Follow.find({ followingId: id });
    return res.status(200).json(followers);
  } catch (err) {
    console.error("❌ Get followers error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @desc    Get all artists a user/artist follows
// @route   GET /api/v1/follow/following/:id
exports.getFollowing = async (req, res) => {
  try {
    const { id } = req.params;
    const following = await Follow.find({ followerId: id });
    return res.status(200).json(following);
  } catch (err) {
    console.error("❌ Get following error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @desc    Check if follower is already following another artist
// @route   POST /api/v1/follow/is-following
// @access  Public
exports.checkFollowStatus = async (req, res) => {
  try {
    const { followerId, followingId } = req.body;

    if (!followerId || !followingId) {
      return res.status(400).json({ message: "Both followerId and followingId are required." });
    }

    const isFollowing = await Follow.exists({ followerId, followingId });
    res.status(200).json({ isFollowing: !!isFollowing });
  } catch (error) {
    console.error("❌ Error checking follow status:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
