const Feedback = require("../models/Feedback");

exports.createFeedback = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) return res.status(400).json({ success: false, message: "Message is required" });
    const feedback = await Feedback.create({ userEmail: req.user.email, message: message.trim() });
    res.status(201).json({ success: true, feedback });
  } catch (error) {
    next(error);
  }
};
