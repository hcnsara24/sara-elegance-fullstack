const express = require("express");

const {
  register,
  login,
  googleAuth,
  updateProfile
} = require("../controllers/authController");

const { loginLimiter } = require("../middleware/rateLimiter");
const protect = require("../middleware/auth");

const router = express.Router();

router.post("/register", register);
router.post("/login", loginLimiter, login);

// Google authentication
router.post("/google", googleAuth);

// Profile update
router.put("/me", protect, updateProfile);

module.exports = router;
