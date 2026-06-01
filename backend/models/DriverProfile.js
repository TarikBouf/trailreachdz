const mongoose = require('mongoose');
const driverProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  bio: { type: String, default: '' },
  vehicleType: { type: String, enum: ['4x4', 'boat', 'both'], default: '4x4' },
  capacity: { type: Number, default: 4 },
  wilaya: { type: String, default: '' },
  experience: { type: String, default: '' },
  phone: { type: String, default: '' },
  avgRating: { type: Number, default: 0 }
}, { timestamps: true });
module.exports = mongoose.model('DriverProfile', driverProfileSchema);