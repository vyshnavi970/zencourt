const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  skillLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'Pro'], required: true },
  gameType: { type: String, enum: ['Singles', 'Doubles'], required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  players: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    skillLevel: { type: String, required: true }
  }],
  maxPlayers: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Game', gameSchema);
