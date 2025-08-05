// controllers/otpController.js
const { client, getIsClientReady } = require("../utils/whatsappClient");
const otpStore = require("../otpStore");

// Send OTP
exports.sendOtp = async (req, res) => {
  console.log(req.body);
  const { phoneNumber } = req.body;
  if (!phoneNumber) return res.status(400).send("Phone number required");

  // Check WhatsApp readiness
  if (!getIsClientReady()) {
    return res
      .status(503)
      .send("WhatsApp client is not ready. Please scan the QR code in backend terminal.");
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[phoneNumber] = otp;

  try {
    await client.sendMessage(`${phoneNumber}@c.us`, `Your OTP is: ${otp}`);
    setTimeout(() => delete otpStore[phoneNumber], 300000);
    res.send("OTP sent");
  } catch (e) {
    console.error("Error sending OTP via WhatsApp:", e);
    res.status(500).send("Failed to send OTP");
  }
};

// Verify OTP
exports.verifyOtp = (req, res) => {
  const { phoneNumber, otp } = req.body;
  if (otpStore[phoneNumber] === otp) {
    delete otpStore[phoneNumber];
    return res.send("OTP verified");
  }
  res.status(400).send("Invalid OTP");
};
