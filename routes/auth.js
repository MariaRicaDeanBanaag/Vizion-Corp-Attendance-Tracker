const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Register (Admin only)
router.post('/register', async (req, res) => {
  try {
    const { employeeId, name, password, role, department } = req.body;
    const existing = await User.findOne({ employeeId });
    if (existing) return res.status(400).json({ error: 'Employee already exists' });

    const user = new User({ employeeId, name, password, role, department });
    await user.save();
    res.json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { employeeId, password } = req.body;
    const user = await User.findOne({ employeeId });
    if (!user) return res.status(400).json({ error: 'Invalid employee ID or password' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid employee ID or password' });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '8h'
    });

    res.json({ token, user: { id: user._id, employeeId: user.employeeId, name: user.name, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
});

module.exports = router;
