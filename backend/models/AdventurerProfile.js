const mongoose = require('mongoose');
const adventurerProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  wilaya: { type: String, default: '' },
  bio: { type: String, default: '' }
}, { timestamps: true });
module.exports = mongoose.model('AdventurerProfile', adventurerProfileSchema);