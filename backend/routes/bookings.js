const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Listing = require('../models/Listing');
const AdventurerProfile = require('../models/AdventurerProfile');
const authMiddleware = require('../middleware/auth');

router.post('/', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'adventurer') return res.status(403).json({ message: 'Only adventurers can book' });
    const adventurerProfile = await AdventurerProfile.findOne({ userId: req.user.id });
    if (!adventurerProfile) return res.status(404).json({ message: 'Adventurer profile not found' });
    const listing = await Listing.findById(req.body.listingId);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    if (!listing.available) return res.status(400).json({ message: 'Listing not available' });
    const { numberOfPeople, date } = req.body;
    if (numberOfPeople < listing.minPeople || numberOfPeople > listing.maxPeople) {
      return res.status(400).json({ message: `Group size must be between ${listing.minPeople} and ${listing.maxPeople}` });
    }
    const totalPrice = listing.pricePerPerson * numberOfPeople;
    const booking = await Booking.create({
      listingId: listing._id,
      adventurerId: adventurerProfile._id,
      driverId: listing.driverId,
      date,
      numberOfPeople,
      totalPrice,
      status: 'pending'
    });
    res.status(201).json(booking);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/my', authMiddleware, async (req, res) => {
  try {
    let bookings;
    if (req.user.role === 'adventurer') {
      const profile = await AdventurerProfile.findOne({ userId: req.user.id });
      bookings = await Booking.find({ adventurerId: profile._id })
        .populate('listingId').populate('driverId');
    } else {
      const profile = await require('../models/DriverProfile').findOne({ userId: req.user.id });
      bookings = await Booking.find({ driverId: profile._id })
        .populate('listingId').populate('adventurerId');
    }
    res.json(bookings);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'driver') return res.status(403).json({ message: 'Only drivers can update booking status' });
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;