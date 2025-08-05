const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const { signup, login, userSignup, userLogin } = require("../controllers/authController");
// const artistController = require("../controllers/artistController");



const otpController = require("../controllers/otpController");

router.post("/send-otp", otpController.sendOtp);
router.post("/verify-otp", otpController.verifyOtp);

const { sendOtp } = require("../controllers/otpController");

router.post("/send-otp", sendOtp);


// @route   GET /api/v1/auth/test
// @desc    Simple ping for route check
router.get("/test", (req, res) => {
  return res.send("✅ Auth route working!");
});



// @route   POST /api/v1/auth/signup
// @desc    Register a new artist
// @access  Public
router.post(
  "/signup",
  [
    check("username", "Username is required").notEmpty(),
    check("email", "Please include a valid email").isEmail(),
    check("password", "Password must be at least 8 characters").isLength({ min: 8 })
  ],
  signup
);

// @route   POST /api/v1/auth/login
// @desc    Authenticate artist & return basic info
// @access  Public
router.post(
  "/login",
  [
    check("email", "Please include a valid email").isEmail(),
    check("password", "Password is required").exists()
  ],
  login
);

router.post(
  "/signup-user",
  [
    check("username", "Username is required").notEmpty(),
    check("email", "Please include valid email").isEmail(),
    check("password", "Password must be 8+ characters").isLength({ min: 8 })
  ],
  userSignup
);

router.post(
  "/login-user",
  [
    check("email", "Please include valid email").isEmail(),
    check("password", "Password is required").exists()
  ],
  userLogin
);







module.exports = router;
