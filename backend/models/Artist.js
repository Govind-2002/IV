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
  category: String,
  phone: String,
  city: String,
  state: String,
  budget: String,
  performAbroad: Boolean,
  performPanIndia: Boolean,
  preferredLocations: String,

  // 🆕 Manual unavailability tracking
  unavailableDates: {
    type: [String], // Store dates as ['2025-08-20', '2025-09-01']
    default: []
  },

  createdAt: { type: Date, default: Date.now }
});

// 🔐 Password hashing middleware
artistSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// artist profile update

module.exports = mongoose.model('Artist', artistSchema);
