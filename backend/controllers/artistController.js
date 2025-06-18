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
