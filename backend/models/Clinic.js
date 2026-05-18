const mongoose = require('mongoose');

const clinicSchema = new mongoose.Schema({
  coachName: { type: String, required: true },
  days: [{ type: String }],
  time: { type: String, required: true },
  availableSeats: { type: Number, required: true },
  enrolledUsers: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    skillLevel: { type: String, required: true }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Clinic', clinicSchema);
