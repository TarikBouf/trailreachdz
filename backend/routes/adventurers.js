const express = require('express');
const router = express.Router();
const AdventurerProfile = require('../models/AdventurerProfile');
const authMiddleware = require('../middleware/auth');

router.get('/me', authMiddleware, async (req, res) => {
  try {
    const profile = await AdventurerProfile.findOne({ userId: req.user.id }).populate('userId', 'name email');
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const profile = await AdventurerProfile.findById(req.params.id).populate('userId', 'name email');
    if (!profile) return res.status(404).json({ message: 'Not found' });
    res.json(profile);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const profile = await AdventurerProfile.findById(req.params.id);
    if (!profile) return res.status(404).json({ message: 'Not found' });
    if (profile.userId.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });
    const updated = await AdventurerProfile.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;