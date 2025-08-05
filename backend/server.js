const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const artistRoutes = require("./routes/artistRoutes");
const followRoutes = require('./routes/followRoutes');
const productRoutes = require('./routes/productRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const userRoutes = require("./routes/userRoutes");
const client = require("./utils/whatsappClient");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// parse JSON bodies

// Connect to MongoDB
console.log("🔍 Connecting to:", process.env.MONGO_URI);

connectDB();

// Mount Auth Routes at /api/v1/auth
app.use("/api/v1/auth", authRoutes);

// Mount Artist Routes at /api/v1/artists
app.use('/api/v1/artists', artistRoutes);

app.use('/api/v1/follow', followRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/payments', paymentRoutes);

// User related routes
app.use("/api/v1/users", userRoutes);

// A simple root endpoint (optional)
app.get("/", (req, res) => {
  res.send("✅ VedicVirasat backend is running");
});

// Error-handling middleware (optional, but recommended)
app.use((err, req, res, next) => {
  console.error("Global error handler:", err.stack);
  res.status(500).json({ message: "Internal Server Error", error: err.message });
});


const mongoose = require("mongoose");


mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("MongoDB connection failed:", err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
