const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Virtual Birthday Server is running!' });
});

// Mock data for testing
let users = [
  { id: 1, name: 'Admin User', email: 'admin@birthday.com', password: 'admin123', role: 'admin' },
  { id: 2, name: 'Demo User', email: 'demo@birthday.com', password: 'user123', role: 'user' }
];
let celebrations = [];
let contacts = [];

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    res.json({ 
      token: 'mock-token', 
      user: { id: user.id, name: user.name, email: user.email, role: user.role } 
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  const newUser = { id: users.length + 1, name, email, password, role: 'user' };
  users.push(newUser);
  res.status(201).json({ message: 'User registered successfully' });
});

// Celebration routes
app.post('/api/celebrations', (req, res) => {
  const celebration = { id: celebrations.length + 1, ...req.body, _id: celebrations.length + 1 };
  celebrations.push(celebration);
  res.status(201).json(celebration);
});

app.get('/api/celebrations', (req, res) => {
  res.json(celebrations);
});

app.delete('/api/celebrations/:id', (req, res) => {
  celebrations = celebrations.filter(c => c._id != req.params.id);
  res.json({ message: 'Celebration deleted' });
});

// Contact routes
app.post('/api/contact', (req, res) => {
  contacts.push({ id: contacts.length + 1, ...req.body });
  res.status(201).json({ message: 'Message sent successfully' });
});

// Stats route
app.get('/api/stats', (req, res) => {
  res.json({
    totalCelebrations: celebrations.length,
    activeCelebrations: celebrations.filter(c => c.status === 'Active').length,
    totalUsers: users.length,
    totalContacts: contacts.length
  });
});

app.listen(PORT, () => {
  console.log(`🎉 Virtual Birthday Server running on port ${PORT}`);
  console.log(`🌐 Visit: http://localhost:${PORT}`);
});