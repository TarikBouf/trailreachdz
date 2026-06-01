const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Booking = require('../models/Booking');
const DriverProfile = require('../models/DriverProfile');
const AdventurerProfile = require('../models/AdventurerProfile');
const authMiddleware = require('../middleware/auth');

router.post('/', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'adventurer') return res.status(403).json({ message: 'Only adventurers can leave reviews' });
    const adventurerProfile = await AdventurerProfile.findOne({ userId: req.user.id });
    const { bookingId, rating, comment } = req.body;
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.status !== 'completed') return res.status(400).json({ message: 'Can only review completed bookings' });
    const existing = await Review.findOne({ bookingId });
    if (existing) return res.status(400).json({ message: 'Already reviewed this booking' });
    const review = await Review.create({
      bookingId,
      driverId: booking.driverId,
      adventurerId: adventurerProfile._id,
      rating,
      comment
    });
    const allReviews = await Review.find({ driverId: booking.driverId });
    const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    await DriverProfile.findByIdAndUpdate(booking.driverId, { avgRating: Math.round(avg * 10) / 10 });
    res.status(201).json(review);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/driver/:driverId', async (req, res) => {
  try {
    const reviews = await Review.find({ driverId: req.params.driverId })
      .populate({ path: 'adventurerId', populate: { path: 'userId', select: 'name' } });
    res.json(reviews);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;