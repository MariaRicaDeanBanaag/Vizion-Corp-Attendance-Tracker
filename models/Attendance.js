const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  signInTime: { type: Date },
  breakStartTime: { type: Date },
  breakEndTime: { type: Date },
  signOutTime: { type: Date },
});

module.exports = mongoose.model('Attendance', AttendanceSchema);
