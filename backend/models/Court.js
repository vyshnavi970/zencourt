const mongoose = require('mongoose');

const courtSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, default: 'HSR Layout, Bangalore' },
  price: { type: Number, default: 950 },
  surface: { type: String, default: 'Hardcourt' },
  lighting: { type: Boolean, default: true },
  hasRecording: { type: Boolean, default: false },
  rating: { type: Number, default: 4.6 },
  slots: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Slot' }]
}, { timestamps: true });

module.exports = mongoose.model('Court', courtSchema);
