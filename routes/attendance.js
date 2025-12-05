const express = require('express');
const Attendance = require('../models/Attendance');
const auth = require('../middleware/auth');
const router = express.Router();

// Sign In
router.post('/signin', auth, async (req, res) => {
  try {
    const attendance = new Attendance({
      user: req.user._id,
      signInTime: new Date(),
    });
    await attendance.save();
    res.json({ message: 'Signed in successfully', attendance });
  } catch (err) {
    res.status(500).json({ error: 'Sign in failed' });
  }
});

// Start Break
router.post('/break/start', auth, async (req, res) => {
  try {
    const record = await Attendance.findOne({ user: req.user._id }).sort({ date: -1 });
    record.breakStartTime = new Date();
    await record.save();
    res.json({ message: 'Break started', record });
  } catch (err) {
    res.status(500).json({ error: 'Break start failed' });
  }
});

// End Break
router.post('/break/end', auth, async (req, res) => {
  try {
    const record = await Attendance.findOne({ user: req.user._id }).sort({ date: -1 });
    record.breakEndTime = new Date();
    await record.save();
    res.json({ message: 'Break ended', record });
  } catch (err) {
    res.status(500).json({ error: 'Break end failed' });
  }
});

// Sign Out
router.post('/signout', auth, async (req, res) => {
  try {
    const record = await Attendance.findOne({ user: req.user._id }).sort({ date: -1 });
    record.signOutTime = new Date();
    await record.save();
    res.json({ message: 'Signed out successfully', record });
  } catch (err) {
    res.status(500).json({ error: 'Sign out failed' });
  }
});

module.exports = router;
