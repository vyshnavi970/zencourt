const mongoose = require('mongoose');

const courtSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, default: 'HSR Layout, Bangalore' },
  slots: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Slot' }]
}, { timestamps: true });

module.exports = mongoose.model('Court', courtSchema);
