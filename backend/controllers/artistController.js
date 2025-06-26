const Artist = require('../models/Artist');
const Booking = require('../models/Booking');
const multer = require('multer');
const cloudinary = require('../utils/cloudinary');


// @desc    Update an existing artist profile
// @route   PUT /api/v1/artists/:id
// @access  Public or Protected (optional)
exports.updateArtistProfile = async (req, res) => {
  try {
    const artistId = req.params.id;
    const updates = req.body;

    if(!updates || !updates.budget.average || !updates.budget.minimum){
      return res.status(400).json({ message: "Both average and minimum budgets are required" });
    }

    const updatedArtist = await Artist.findByIdAndUpdate(artistId, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedArtist) {
      return res.status(404).json({ message: "Artist not found" });
    }

    res.status(200).json({
      message: "Artist profile updated successfully",
      artist: updatedArtist,
    });
  } catch (error) {
    console.error("Error updating artist profile:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get artist profile by ID
// @route   GET /api/v1/artists/:id
// @access  Public or Auth-protected
exports.getArtistById = async (req, res) => {
  try {
    const { id } = req.params;

    const artist = await Artist.findById(id).select('-password'); // Exclude password

    if (!artist) {
      return res.status(404).json({ message: "Artist not found" });
    }

    res.status(200).json({ artist });
  } catch (err) {
    console.error("❌ Error fetching artist by ID:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @desc    Get all registered artists
// @route   GET /api/v1/artists
// @access  Public
exports.getAllArtists = async (req, res) => {
  try {
    const artists = await Artist.find().sort({ createdAt: -1 }).lean();

    const formattedArtists = artists.map(artist => ({
      ...artist,
      id: artist._id.toString(),
      _id: undefined, // Remove _id
      __v: undefined  // Optionally remove __v
    }));

    res.status(200).json(formattedArtists);
  } catch (error) {
    console.error("❌ Error fetching artists:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Add unavailable dates for artist manually
// @route   PATCH /api/v1/artists/:id/unavailable/add
exports.addUnavailableDates = async (req, res) => {
  try {
    const { id } = req.params;
    const { dates } = req.body; // array of strings like ['2025-08-20', ...]

    if (!Array.isArray(dates)) {
      return res.status(400).json({ message: 'Dates must be an array of strings' });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize today's date

    // Get confirmed booking dates (always keep these)
    const confirmedBookings = await Booking.find({
      artistId: id,
      status: 'confirmed'
    });

    const confirmedDates = confirmedBookings.map(b =>
      b.eventDate.toISOString().split('T')[0]
    );

    // Merge input dates and confirmed booking dates
    const combinedDatesSet = new Set([...dates, ...confirmedDates]);

    // Remove past dates from the set
    const filteredDates = Array.from(combinedDatesSet).filter(dateStr => {
      const date = new Date(dateStr);
      date.setHours(0, 0, 0, 0); // Normalize date
      return date >= today;
    });

    // Update artist document
    const artist = await Artist.findByIdAndUpdate(
      id,
      { unavailableDates: filteredDates },
      { new: true }
    );

    res.status(200).json({
      message: 'Unavailable dates updated',
      unavailableDates: artist.unavailableDates
    });

  } catch (err) {
    console.error('❌ Error updating unavailable dates:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Remove unavailable dates manually
// @route   PATCH /api/v1/artists/:id/unavailable/remove
exports.removeUnavailableDates = async (req, res) => {
  try {
    const { id } = req.params;
    const { dates } = req.body;

    if (!Array.isArray(dates)) {
      return res.status(400).json({ message: 'Dates must be an array' });
    }

    const artist = await Artist.findByIdAndUpdate(
      id,
      { $pull: { unavailableDates: { $in: dates } } },
      { new: true }
    );

    res.status(200).json({ message: 'Dates removed', unavailableDates: artist.unavailableDates });
  } catch (err) {
    console.error('❌ Remove unavailable dates error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.removeArtistImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { imageUrl } = req.body;

    if (!imageUrl) return res.status(400).json({ error: 'No image URL provided' });

    const artist = await Artist.findById(id);
    if (!artist) return res.status(404).json({ error: 'Artist not found' });

    // Extract public_id from URL to delete from Cloudinary
    const parts = imageUrl.split('/');
    const filename = parts[parts.length - 1];
    const publicId = `artist_gallery/${filename.split('.')[0]}`;

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(publicId);

    // Remove from DB
    artist.galleryImages = artist.galleryImages.filter(url => url !== imageUrl);
    await artist.save();

    res.status(200).json({ message: 'Image deleted successfully' });
  } catch (err) {
    console.error('❌ Delete error:', err);
    res.status(500).json({ error: 'Failed to delete image', detail: err.message });
  }
};

exports.uploadArtistImage = async (req, res) => {
  try {
    const { id } = req.params;
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const file = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

    const result = await cloudinary.uploader.upload(file, {
      folder: 'artist_gallery',
    });

    const artist = await Artist.findById(id);
    if (!artist) return res.status(404).json({ error: 'Artist not found' });

    artist.galleryImages = [...(artist.galleryImages || []), result.secure_url];
    await artist.save();

    res.status(200).json({ message: 'Image uploaded', imageUrl: result.secure_url });
  } catch (err) {
    console.error('❌ Upload error:', err);
    res.status(500).json({ error: 'Upload failed', detail: err.message });
  }
};

/*
 * @desc Upload image to Cloudinary and optionally associate it with an artist
 * @route POST /api/v1/artists/upload-image
 * @access Public or Auth-Protected
 */
exports.uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    
    const file = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    
    const result = await cloudinary.uploader.upload(file, {
      folder: 'artist_profiles',
    });
    

    if (req.body.artistId) {
      const artist = await Artist.findById(req.body.artistId);
      if (!artist) {
        return res.status(404).json({ error: "Artist not found" });
      }

      artist.imageUrl = result.secure_url;
      await artist.save();
    }

    res.status(200).json({ imageUrl: result.secure_url });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "Upload failed", details: error.message });
  }
};

/*
 * @desc Upload a video and add it to the artist's video gallery
 * @route POST /api/v1/artists/:id/upload-video
 * @access Public or Auth-Protected
 */
exports.uploadArtistVideo = async (req, res) => {
  const artistId = req.params.id;

  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  try {
    const fileStr = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

    const result = await cloudinary.uploader.upload(fileStr, {
      resource_type: "video", // 🔑 tells Cloudinary this is a video
      folder: "artist_videos"
    });

    const artist = await Artist.findById(artistId);
    if (!artist) {
      return res.status(404).json({ error: "Artist not found" });
    }

    artist.videoGallery.push(result.secure_url);
    await artist.save();

    res.status(200).json({ videoUrl: result.secure_url });
  } catch (error) {
    console.error("Video upload error:", error);
    res.status(500).json({ error: "Failed to upload video", details: error.message });
  }
};

/*
 * @desc Remove a video from Cloudinary and the artist's videoGallery array
 * @route PUT /api/v1/artists/:id/remove-video
 * @access Private
 */
exports.removeArtistVideo = async (req, res) => {
  const { id } = req.params;
  const { videoUrl } = req.body;

  if (!videoUrl) {
    return res.status(400).json({ error: "No video URL provided" });
  }

  try {
    // Extract public_id from URL
    const publicId = videoUrl.split('/').pop().split('.')[0]; // e.g., "artist_videos/abc123"
    const folderPrefix = 'artist_videos/';

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(`${folderPrefix}${publicId}`, {
      resource_type: 'video',
    });

    // Remove URL from artist document
    const artist = await Artist.findById(id);
    if (!artist) {
      return res.status(404).json({ error: "Artist not found" });
    }

    artist.videoGallery = artist.videoGallery.filter(url => url !== videoUrl);
    await artist.save();

    return res.status(200).json({ message: "Video deleted successfully" });
  } catch (error) {
    console.error("❌ Error removing video:", error);
    res.status(500).json({ error: "Server error while deleting video", details: error.message });
  }
};
