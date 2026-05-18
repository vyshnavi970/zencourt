const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  time: { type: String, required: true },
  date: { type: String, required: true },
  maxPlayers: { type: Number, default: 4 },
  bookedPlayers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  court: { type: mongoose.Schema.Types.ObjectId, ref: 'Court' }
}, { timestamps: true });

module.exports = mongoose.model('Slot', slotSchema);
