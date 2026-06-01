const mongoose = require('mongoose');
const bookingSchema = new mongoose.Schema({
  listingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },
  adventurerId: { type: mongoose.Schema.Types.ObjectId, ref: 'AdventurerProfile', required: true },
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'DriverProfile', required: true },
  date: { type: Date, required: true },
  numberOfPeople: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'accepted', 'declined', 'completed'], default: 'pending' }
}, { timestamps: true });
module.exports = mongoose.model('Booking', bookingSchema);