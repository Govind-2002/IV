const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: ['Handicrafts', 'Books', 'Apparel', 'Decor', 'Spiritual Items'], // Add more as needed
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    imageUrl: {
      type: String,
      required: true
    },
    dataAiHint: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
