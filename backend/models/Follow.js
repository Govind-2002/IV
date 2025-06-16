const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const followSchema = new Schema(
  {
    followerId: {
      type: Schema.Types.ObjectId,
      required: true
    },
    followingId: {
      type: Schema.Types.ObjectId,
      required: true
    }
  },
  { timestamps: true }
);

// Prevent the same follower from following the same artist multiple times
followSchema.index({ followerId: 1, followingId: 1 }, { unique: true });

module.exports = mongoose.model('Follow', followSchema);
