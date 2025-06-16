const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // MONGO_URI should be defined in your .env (e.g. MONGO_URI="mongodb://localhost:27017/vedicvirasat")
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // No need for useNewUrlParser or useUnifiedTopology (v4+ driver ignores these)
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`MongoDB connection failed: ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
