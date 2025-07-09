const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    artistId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Artist'
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User'
    },

    // Event Info
    eventName: {
      type: String,
      required: true,
      trim: true
    },
    eventDate: {
      type: Date,
      required: true
    },
    eventTime: {
      type: String,
      required: true
    },
    venue: {
      type: String,
      required: true
    },

    // Contact Info
    contactName: {
      type: String,
      required: true
    },
    contactPhone: {
      type: String,
      required: true
    },
    contactEmail: {
      type: String,
      required: true
    },

    // Additional info
    requirements: {
      type: String
    },

    // Payment Info (mocked)
    paymentMethod: {
      type: String,
      enum: ['card', 'upi', 'netbanking'],
      required: true
    },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'advance_paid', 'fully_paid'],
      default: 'unpaid'
    },

    // Optional: status
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
