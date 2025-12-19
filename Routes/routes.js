const express = require('express');
const {
  register,
  login,
  createCelebration,
  getCelebrations,
  updateCelebration,
  deleteCelebration,
  createContact,
  getContacts,
  getStats
} = require('../Controller/controller');

const router = express.Router();

// Auth Routes
router.post('/auth/register', register);
router.post('/auth/login', login);

// Celebration Routes
router.post('/celebrations', createCelebration);
router.get('/celebrations', getCelebrations);
router.put('/celebrations/:id', updateCelebration);
router.delete('/celebrations/:id', deleteCelebration);

// Contact Routes
router.post('/contact', createContact);
router.get('/contacts', getContacts);

// Stats Route
router.get('/stats', getStats);

module.exports = router;