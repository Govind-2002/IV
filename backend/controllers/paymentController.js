const crypto = require('crypto');
const razorpay = require('../utils/razorpay');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const Razorpay = require('razorpay');
const Artist = require('../models/Artist');

exports.createOrder = async (req, res) => {
  const { amount, currency = 'INR', artistId } = req.body;

  try {
    // 🧠 Fetch artist Razorpay keys
    const artist = await Artist.findById(artistId);
    if (!artist || !artist.razorpayId || !artist.razorpaySecret) {
      return res.status(400).json({ error: "Artist Razorpay credentials not found" });
    }

    // 🔐 Initialize Razorpay with artist's credentials
    const razorpayInstance = new Razorpay({
      key_id: artist.razorpayId,
      key_secret: artist.razorpaySecret,
    });

    // 📦 Create order
    const options = {
      amount,
      currency,
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpayInstance.orders.create(options);
    res.status(200).json(order);

  } catch (err) {
    console.error("❌ Error creating Razorpay order:", err);
    res.status(500).json({ error: 'Failed to create Razorpay order' });
  }
};

exports.verifyPayment = async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    bookingId,
    paymentType
  } = req.body;

  try {
    const booking = await Booking.findById(bookingId).populate('artistId');
    if (!booking) return res.status(404).json({ error: "Booking not found" });

    const artist = booking.artistId;
    if (!artist || !artist.razorpaySecret) {
      return res.status(400).json({ error: "Artist Razorpay secret not found" });
    }

    const generatedSignature = crypto
      .createHmac("sha256", artist.razorpaySecret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({ error: "Invalid signature. Payment verification failed" });
    }

    // ✅ Save Payment
    await Payment.create({
      bookingId: booking._id,
      artistId: artist._id,
      userId: booking.userId,
      eventName: booking.eventName,
      eventDate: booking.eventDate,
      amount: paymentType === 'advance' ? 500 : 1000,
      paymentType,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      status: 'success'
    });

    // ✅ Update Booking
    booking.paymentStatus = paymentType === 'advance' ? 'advance_paid' : 'fully_paid';
    await booking.save();

    res.status(200).json({ message: "Payment verified and saved successfully" });

  } catch (error) {
    console.error("❌ Payment verification error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

exports.getArtistPayments = async (req, res) => {
  try {
    const { artistId } = req.params;

    // 1. All successful payments
    const payments = await Payment.find({ artistId }).sort({ createdAt: -1 });

    // 2. Pending payouts logic from bookings
    const pendingBookings = await Booking.find({
      artistId,
      $or: [
        { status: "confirmed", paymentStatus: "unpaid" },
        { status: "completed", paymentStatus: "advance_paid" }
      ]
    });

    // Calculate total pending payout from these bookings
    const pendingTotal = pendingBookings.reduce((sum, b) => {
      if (b.status === "confirmed") return sum + 500;      // advance pending
      if (b.status === "completed") return sum + 1000;     // final pending
      return sum;
    }, 0);

    res.status(200).json({ payments, pendingPayout: pendingTotal });
  } catch (error) {
    console.error("❌ Error fetching artist payments:", error);
    res.status(500).json({ error: "Failed to fetch artist payments" });
  }
};
