const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const { protect, adminOnly } = require('../middleware/auth');

// Dashboard stats
router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const [totalStudents, totalEvents, totalRegistrations, attendedCount, upcomingEvents, recentRegistrations] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      Event.countDocuments(),
      Registration.countDocuments({ status: 'confirmed' }),
      Registration.countDocuments({ attended: true }),
      Event.find({ status: 'upcoming' }).sort({ date: 1 }).limit(5),
      Registration.find().populate('student', 'name email').populate('event', 'title').sort({ createdAt: -1 }).limit(10),
    ]);
    const attendanceRate = totalRegistrations > 0 ? Math.round((attendedCount / totalRegistrations) * 100) : 0;
    res.json({ success: true, stats: { totalStudents, totalEvents, totalRegistrations, attendedCount, attendanceRate, upcomingEvents, recentRegistrations } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get all students
router.get('/users', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find({ role: 'student' }).sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Event analytics
router.get('/analytics/:eventId', protect, adminOnly, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    const registrations = await Registration.find({ event: req.params.eventId }).populate('student', 'name department year');
    const attended = registrations.filter(r => r.attended).length;
    const deptStats = {};
    registrations.forEach(r => {
      const dept = r.student?.department || 'Unknown';
      deptStats[dept] = (deptStats[dept] || 0) + 1;
    });
    res.json({ success: true, analytics: { event, totalRegistrations: registrations.length, attended, notAttended: registrations.length - attended, departmentBreakdown: deptStats, registrations } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;