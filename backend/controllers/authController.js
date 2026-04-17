const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role, name: user.name }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, isActive: true });
  if (!user) return res.status(404).json({ message: 'User not found or inactive' });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  return res.json({ token: signToken(user), user: { id: user._id, name: user.name, role: user.role } });
};

exports.createAdmin = async (req, res) => {
  const { name, email, password, role = 'admin' } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email already exists' });

  const hash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hash, role });

  return res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
};

exports.disableAdmin = async (req, res) => {
  const { id } = req.params;
  const user = await User.findByIdAndUpdate(id, { isActive: false }, { new: true });
  if (!user) return res.status(404).json({ message: 'User not found' });
  return res.json({ message: 'Admin access removed; historical data is preserved.', userId: user._id });
};

exports.verifyFamilyAccess = (req, res) => {
  const { code } = req.body;
  return res.json({ access: code === process.env.FAMILY_ACCESS_CODE });
};
