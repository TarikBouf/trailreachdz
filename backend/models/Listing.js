const mongoose = require('mongoose');
const listingSchema = new mongoose.Schema({
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'DriverProfile', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  locationType: { type: String, enum: ['beach_trail', 'beach_boat', 'mountain'], required: true },
  wilaya: { type: String, required: true },
  departurePoint: { type: String, required: true },
  pricePerPerson: { type: Number, required: true },
  minPeople: { type: Number, default: 1 },
  maxPeople: { type: Number, default: 6 },
  duration: { type: String, required: true },
  photos: { type: [String], default: [] },
  available: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Listing', listingSchema);