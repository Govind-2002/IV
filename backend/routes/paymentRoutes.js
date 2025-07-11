const express = require("express");
const router = express.Router();
const { createOrder, verifyPayment, getArtistPayments } = require("../controllers/paymentController");

router.post("/create-order", createOrder);
router.post("/verify-payment", verifyPayment);

// GET /api/v1/payments/artist/:artistId
router.get('/artist/:artistId', getArtistPayments);

module.exports = router;
