const express = require("express");
const router = express.Router();
const client = require("../utils/whatsappClient");
const otpStore = require("../otpStore");

router.post("/send-otp", async (req, res) => {
  const { phoneNumber } = req.body;
  if (!phoneNumber) return res.status(400).send("Phone number required");

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[phoneNumber] = otp;

  try {
    await client.sendMessage(`${phoneNumber}@c.us`, `Your OTP is: ${otp}`);
    setTimeout(() => delete otpStore[phoneNumber], 300000);
    res.send("OTP sent");
  } catch (e) {
    res.status(500).send("Failed to send OTP");
  }
});

router.post("/verify-otp", (req, res) => {
  const { phoneNumber, otp } = req.body;
  if (otpStore[phoneNumber] === otp) {
    delete otpStore[phoneNumber];
    return res.send("OTP verified");
  }
  res.status(400).send("Invalid OTP");
});

module.exports = router;
