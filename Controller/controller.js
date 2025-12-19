const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Celebration, Contact } = require('../Model/model');

// Auth Controllers
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '24h' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Celebration Controllers
const createCelebration = async (req, res) => {
  try {
    const celebration = new Celebration(req.body);
    await celebration.save();
    res.status(201).json(celebration);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getCelebrations = async (req, res) => {
  try {
    const celebrations = await Celebration.find().populate('createdBy', 'name email');
    res.json(celebrations);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const updateCelebration = async (req, res) => {
  try {
    const celebration = await Celebration.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(celebration);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteCelebration = async (req, res) => {
  try {
    await Celebration.findByIdAndDelete(req.params.id);
    res.json({ message: 'Celebration deleted successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Contact Controllers
const createContact = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json({ message: 'Message sent successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Stats Controller
const getStats = async (req, res) => {
  try {
    const totalCelebrations = await Celebration.countDocuments();
    const activeCelebrations = await Celebration.countDocuments({ status: 'Active' });
    const totalUsers = await User.countDocuments();
    const totalContacts = await Contact.countDocuments();
    
    res.json({
      totalCelebrations,
      activeCelebrations,
      totalUsers,
      totalContacts
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  register,
  login,
  createCelebration,
  getCelebrations,
  updateCelebration,
  deleteCelebration,
  createContact,
  getContacts,
  getStats
};