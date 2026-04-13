import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    const admin = await Admin.findOne({ email }).select('+password');
    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }
    const token = generateToken(admin._id);
    res.status(200).json({ success: true, token, admin: { id: admin._id, email: admin.email } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getMe = async (req, res) => {
  res.status(200).json({ success: true, admin: req.admin });
};

const seedAdmin = async (req, res) => {
  try {
    const existingAdmin = await Admin.findOne({});
    if (existingAdmin) return res.status(400).json({ success: false, message: 'Admin already exists.' });
    const admin = await Admin.create({ email: req.body.email || 'admin@spotlight.com', password: req.body.password || 'Admin@123' });
    res.status(201).json({ success: true, message: 'Admin created successfully.', email: admin.email });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export { loginAdmin, getMe, seedAdmin };
