const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ success: false, message: "Name, email and password are required" });

    if (!/^\S+@\S+\.\S+$/.test(email))
      return res.status(400).json({ success: false, message: "Invalid email format" });

    if (password.length < 6)
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing)
      return res.status(409).json({ success: false, message: "Email already registered" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });

   res.status(201).json({
  success: true,
  user: { id: user._id, name: user.name, email: user.email, role: user.role },
});
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ success: false, message: "Email and password are required" });

    const user = await User.findOne({ email: email.toLowerCase() });
    const valid = user && (await bcrypt.compare(password, user.passwordHash));

    if (!valid)
      return res.status(401).json({ success: false, message: "Invalid email or password" });

   const token = jwt.sign(
  { id: user._id, email: user.email, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);

res.status(200).json({
  success: true,
  token,
  user: { id: user._id, name: user.name, email: user.email, role: user.role },
}); 
  } catch (error) {
    next(error);
  }
};

exports.googleAuth = async (req, res, next) => {
  try {
    const { idToken } = req.body;
    if (!idToken) return res.status(400).json({ success: false, message: "idToken is required" });

    const response = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`);
    if (!response.ok) return res.status(401).json({ success: false, message: "Invalid Google token" });
    const info = await response.json();

    if (info.aud !== process.env.GOOGLE_CLIENT_ID) {
      return res.status(401).json({ success: false, message: "Token not issued for this app" });
    }

    let user = await User.findOne({ email: info.email.toLowerCase() });
    if (!user) {
      user = await User.create({
        name: info.name || info.email.split("@")[0],
        email: info.email,
        passwordHash: await bcrypt.hash(require("crypto").randomBytes(16).toString("hex"), 10),
      });
    }

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.status(200).json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ success: false, message: "Name is required" });
    const user = await User.findByIdAndUpdate(req.user.id, { name: name.trim() }, { new: true });
    res.status(200).json({ success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    next(error);
  }
};
