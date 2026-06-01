const express = require('express');
const router = express.Router();
const DestinationRequest = require('../models/DestinationRequest');
const AdventurerProfile = require('../models/AdventurerProfile');
const authMiddleware = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const requests = await DestinationRequest.find({ status: 'open' })
      .populate({ path: 'adventurerId', populate: { path: 'userId', select: 'name' } })
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'adventurer') return res.status(403).json({ message: 'Only adventurers can request destinations' });
    const adventurerProfile = await AdventurerProfile.findOne({ userId: req.user.id });
    const { locationName, locationType, wilaya, description } = req.body;
    const request = await DestinationRequest.create({
      adventurerId: adventurerProfile._id,
      locationName, locationType, wilaya, description
    });
    res.status(201).json(request);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;