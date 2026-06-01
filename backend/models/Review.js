const mongoose = require('mongoose');
const reviewSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true, unique: true },
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'DriverProfile', required: true },
  adventurerId: { type: mongoose.Schema.Types.ObjectId, ref: 'AdventurerProfile', required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String, default: '' }
}, { timestamps: true });
module.exports = mongoose.model('Review', reviewSchema);