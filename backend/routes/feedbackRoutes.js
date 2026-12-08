const express = require("express");
const protect = require("../middleware/auth");
const { createFeedback } = require("../controllers/feedbackController");

const router = express.Router();
router.post("/", protect, createFeedback);
module.exports = router;
