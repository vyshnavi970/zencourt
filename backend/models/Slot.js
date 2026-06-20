const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  time: { type: String },
  date: { type: String },
  startTime: { type: Date },
  endTime: { type: Date },
  isBooked: { type: Boolean, default: false },
  maxPlayers: { type: Number, default: 4 },
  bookedPlayers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  court: { type: mongoose.Schema.Types.ObjectId, ref: 'Court' }
}, { timestamps: true });

module.exports = mongoose.model('Slot', slotSchema);
