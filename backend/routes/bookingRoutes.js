const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

// POST /api/v1/bookings → Create new booking
router.post('/', bookingController.createBooking);

// Get bookings for a specific artist
router.get('/artist/:artistId', bookingController.getBookingsForArtist);

router.patch('/:id/confirm', bookingController.confirmBooking);
router.patch('/:id/decline', bookingController.declineBooking);

// GET bookings by user
router.get('/user/:userId', bookingController.getBookingsByUser);

module.exports = router;
