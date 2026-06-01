const mongoose = require('mongoose');
const destinationRequestSchema = new mongoose.Schema({
  adventurerId: { type: mongoose.Schema.Types.ObjectId, ref: 'AdventurerProfile', required: true },
  locationName: { type: String, required: true },
  locationType: { type: String, enum: ['beach_trail', 'beach_boat', 'mountain'], required: true },
  wilaya: { type: String, required: true },
  description: { type: String, default: '' },
  status: { type: String, enum: ['open', 'answered'], default: 'open' }
}, { timestamps: true });
module.exports = mongoose.model('DestinationRequest', destinationRequestSchema);