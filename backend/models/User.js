const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, sparse: true, unique: true },
  password: { type: String, required: true },
  age: { type: Number, min: 13, max: 100 },
  gender: { type: String, enum: ['Male', 'Female', 'Other', 'Prefer not to say'] },
  skillLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'Pro'], default: 'Beginner' },
  points: { type: Number, default: 0 },
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
}, { timestamps: true });

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
