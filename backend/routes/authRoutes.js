const express = require('express');
const { register, login } = require('../controllers/authController');
const protect = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

// Protected: only works with a valid token
router.get('/me', protect, async (req, res) => {
  const user = await User.findById(req.userId).select('-passwordHash');
  if (!user) return res.status(401).json({ message: 'User no longer exists' });
  res.json(user);
});

module.exports = router;
