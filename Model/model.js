const mongoose = require('mongoose');

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
}, { timestamps: true });

// Celebration Schema
const celebrationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: Date, required: true },
  guests: { type: Number, default: 0 },
  status: { type: String, enum: ['Pending', 'Active', 'Completed'], default: 'Pending' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  theme: { type: String, default: 'default' },
  message: { type: String }
}, { timestamps: true });

// Contact Schema
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['new', 'read', 'replied'], default: 'new' }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
const Celebration = mongoose.model('Celebration', celebrationSchema);
const Contact = mongoose.model('Contact', contactSchema);

module.exports = { User, Celebration, Contact };