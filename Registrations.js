const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const { protect, adminOnly } = require('../middleware/auth');

// Register for event
router.post('/:eventId', protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    if (event.registeredCount >= event.capacity) {
      return res.status(400).json({ success: false, message: 'Event is full' });
    }
    const existing = await Registration.findOne({ student: req.user._id, event: event._id });
    if (existing) return res.status(400).json({ success: false, message: 'Already registered' });

    const reg = await Registration.create({ student: req.user._id, event: event._id });

    // Generate QR code
    const qrData = JSON.stringify({ registrationId: reg.registrationId, studentId: req.user._id, eventId: event._id });
    const qrCode = await QRCode.toDataURL(qrData);
    reg.qrCode = qrCode;
    await reg.save();

    await Event.findByIdAndUpdate(event._id, { $inc: { registeredCount: 1 } });

    const populated = await reg.populate([{ path: 'event' }, { path: 'student', select: 'name email studentId' }]);
    res.status(201).json({ success: true, registration: populated });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ success: false, message: 'Already registered' });
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get my registrations
router.get('/my/all', protect, async (req, res) => {
  try {
    const registrations = await Registration.find({ student: req.user._id, status: 'confirmed' })
      .populate('event')
      .sort({ createdAt: -1 });
    res.json({ success: true, registrations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get event registrations (admin)
router.get('/event/:eventId', protect, adminOnly, async (req, res) => {
  try {
    const registrations = await Registration.find({ event: req.params.eventId })
      .populate('student', 'name email studentId department')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: registrations.length, registrations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Mark attendance via QR
router.post('/attend/:registrationId', protect, adminOnly, async (req, res) => {
  try {
    const reg = await Registration.findOne({ registrationId: req.params.registrationId });
    if (!reg) return res.status(404).json({ success: false, message: 'Registration not found' });
    if (reg.attended) return res.status(400).json({ success: false, message: 'Already marked present' });
    reg.attended = true;
    reg.attendedAt = new Date();
    await reg.save();
    const populated = await reg.populate([{ path: 'event', select: 'title' }, { path: 'student', select: 'name studentId' }]);
    res.json({ success: true, message: 'Attendance marked', registration: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Cancel registration
router.delete('/:eventId', protect, async (req, res) => {
  try {
    const reg = await Registration.findOneAndDelete({ student: req.user._id, event: req.params.eventId });
    if (!reg) return res.status(404).json({ success: false, message: 'Registration not found' });
    await Event.findByIdAndUpdate(req.params.eventId, { $inc: { registeredCount: -1 } });
    res.json({ success: true, message: 'Registration cancelled' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;