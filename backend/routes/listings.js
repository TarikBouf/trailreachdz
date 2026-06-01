const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing');
const DriverProfile = require('../models/DriverProfile');
const authMiddleware = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const filter = { available: true };
    if (req.query.locationType) filter.locationType = req.query.locationType;
    if (req.query.wilaya) filter.wilaya = req.query.wilaya;
    const listings = await Listing.find(filter)
      .populate({ path: 'driverId', populate: { path: 'userId', select: 'name' } })
      .sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate({ path: 'driverId', populate: { path: 'userId', select: 'name' } });
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    res.json(listing);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'driver') return res.status(403).json({ message: 'Only drivers can create listings' });
    const driverProfile = await DriverProfile.findOne({ userId: req.user.id });
    if (!driverProfile) return res.status(404).json({ message: 'Driver profile not found' });
    const listing = await Listing.create({ ...req.body, driverId: driverProfile._id });
    res.status(201).json(listing);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate('driverId');
    if (!listing) return res.status(404).json({ message: 'Not found' });
    if (listing.driverId.userId.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });
    const updated = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate('driverId');
    if (!listing) return res.status(404).json({ message: 'Not found' });
    if (listing.driverId.userId.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });
    await listing.deleteOne();
    res.json({ message: 'Listing deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/driver/:driverId', async (req, res) => {
  try {
    const listings = await Listing.find({ driverId: req.params.driverId });
    res.json(listings);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;