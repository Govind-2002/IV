const Booking = require('../models/Booking');
const Artist = require('../models/Artist');

// @desc    Create a new artist booking
// @route   POST /api/v1/bookings
// @access  Public
exports.createBooking = async (req, res) => {
  try {
    const {
      userId,
      artistId,
      eventName,
      eventDate,
      eventTime,
      venue,
      contactName,
      contactPhone,
      contactEmail,
      requirements,
      paymentMethod
    } = req.body;

    const rawDate = new Date(eventDate);
    const istOffset = 5.5 * 60; // in minutes
    const eventDateIST = new Date(rawDate.getTime() + istOffset * 60000);

    const newBooking = await Booking.create({
      userId,
      artistId,
      eventName,
      eventDate: eventDateIST,
      eventTime,
      venue,
      contactName,
      contactPhone,
      contactEmail,
      requirements,
      paymentMethod
    });

    res.status(201).json({
      message: 'Booking request submitted successfully',
      booking: newBooking
    });
  } catch (error) {
    console.error('❌ Error submitting booking:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all bookings for a specific artist
// @route   GET /api/v1/bookings/artist/:artistId
// @access  Public (or Protected, if needed)
exports.getBookingsForArtist = async (req, res) => {
  try {
    const { artistId } = req.params;

    const bookings = await Booking.find({ artistId }).sort({ eventDate: 1 });

    res.status(200).json(bookings);
  } catch (error) {
    console.error("❌ Error fetching bookings for artist:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Confirm a booking
// @route   PATCH /api/v1/bookings/:id/confirm
exports.confirmBooking = async (req, res) => {
  try {
    const { id } = req.params;

    // Step 1: Confirm the booking
    const booking = await Booking.findByIdAndUpdate(
      id,
      { status: 'confirmed' },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Step 2: Add eventDate to artist's unavailableDates if not already present
    const formattedDate = booking.eventDate.toISOString().split('T')[0]; // 'YYYY-MM-DD'

    await Artist.findByIdAndUpdate(
      booking.artistId,
      { $addToSet: { unavailableDates: formattedDate } } // avoids duplicates
    );

    res.status(200).json({
      message: 'Booking confirmed and artist date updated',
      booking
    });
  } catch (err) {
    console.error('❌ Confirm booking error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Decline a booking
// @route   PATCH /api/v1/bookings/:id/decline
exports.declineBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Booking.findByIdAndUpdate(
      id,
      { status: 'cancelled' },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.status(200).json({
      message: 'Booking declined',
      booking: updated
    });
  } catch (err) {
    console.error('❌ Decline booking error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

/*
 * @desc Get all bookings for a specific user
 * @route GET /api/v1/bookings/user/:userId
 * @access Public or Protected (based on your app's auth)
 */
exports.getBookingsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const bookings = await Booking.find({ userId })
      .populate('artistId', 'username category') // get artist name/category
      .sort({ createdAt: -1 });

    // Update any outdated status
    const now = new Date();
    for (const booking of bookings) {
      if (booking.status === "confirmed" && booking.eventDate < now) {
        booking.status = "completed";
        await booking.save(); // Save the updated status
      }
    }

    res.status(200).json({ bookings });
  } catch (error) {
    console.error("Failed to fetch user bookings:", error);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
};
