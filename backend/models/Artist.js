const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const artistSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: { type: String, required: true },
  role: { type: String, default: 'artist' },

  // Existing fields
  category: String,
  phone: String,
  city: String,
  state: String,
  budget: {
    average: { type: String, required: true },
    minimum: { type: String, required: true }
  },
  razorpayId: {
    type: String,
    default: ''
  },
  razorpaySecret: {
    type: String,
    default: ''
  },
  performAbroad: Boolean,
  performPanIndia: Boolean,
  preferredLocations: {
    type: Map, // Key: state, Value: array of cities
    of: [String],
    default: {},
  },

  // New fields from interface
  description: { type: String, default: '' },         // Short description for cards
  imageUrl: { type: String, default: '' },
  location: { type: String, default: '' },            // General service location
  detailedProfile: { type: String, default: '' },
  rating: { type: Number, default: 0 },
  priceRange: { type: String, enum: ['$', '$$', '$$$'], default: '$' },
  dataAiHint: { type: String, default: '' },

  // Gallery images
  galleryImages: {
    type: [String],
    default: []
  },

  // 🆕 Video gallery
  videoGallery: {
    type: [String],
    default: []
  },

  // Manual unavailability tracking
  unavailableDates: {
    type: [String], // Format: ['2025-08-20', '2025-09-01']
    default: []
  },

  createdAt: { type: Date, default: Date.now }
});

// 🔐 Password hashing middleware
artistSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

module.exports = mongoose.model('Artist', artistSchema);
