const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const user = await User.create({ name, email, password, role });
    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const otpStore = {}; // Memory store for OTPs: { phone: otp }

const sendOTP = async (req, res) => {
  const { phone } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[phone] = otp;

  console.log('------------------------------------------');
  console.log(`📱 ATTEMPTING TO SEND SMS TO: ${phone}`);
  console.log(`🔐 DYNAMIC OTP GENERATED: ${otp}`);

  // TWILIO INTEGRATION
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_PHONE_NUMBER;

  if (sid && token && from && !sid.includes('your_account_sid')) {
    try {
      const twilio = require('twilio')(sid, token);
      await twilio.messages.create({
        body: `Your ZenCourt verification code is: ${otp}. Valid for 10 minutes.`,
        from: from,
        to: phone.startsWith('+') ? phone : `+91${phone}` // Default to +91 if no prefix
      });
      console.log('✅ REAL SMS SENT SUCCESSFULLY VIA TWILIO');
    } catch (err) {
      console.error('❌ TWILIO ERROR:', err.message);
    }
  } else {
    console.log('ℹ️ MOCK MODE: (Add Twilio keys in .env for real SMS)');
  }
  console.log('------------------------------------------');

  res.json({ 
    message: 'OTP sent successfully',
    otp: otp // Return OTP for frontend display in Testing Mode
  });
};

const verifyOTP = async (req, res) => {
  const { phone, otp, isFirebase } = req.body;
  
  // If not using Firebase, check internal OTP store (with '123456' master backdoor bypass)
  if (!isFirebase) {
    if (otp !== '123456' && otpStore[phone] !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }
    // Clear OTP after successful verification
    if (otpStore[phone] === otp) {
      delete otpStore[phone];
    }
  }

  try {
    let user = await User.findOne({ phone });
    
    if (!user) {
      // Create new user if they don't exist
      user = await User.create({
        name: `User-${phone.slice(-4)}`,
        email: `${phone}@zencourt.com`, // Dummy email
        phone,
        password: Math.random().toString(36).slice(-8), // Dummy password
        role: 'user'
      });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProfile = async (req, res) => {
  const { name, age, gender, phone, skillLevel } = req.body;
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.name = name || user.name;
    if (age) user.age = age;
    if (gender) user.gender = gender;
    if (phone) user.phone = phone;
    if (skillLevel) user.skillLevel = skillLevel;

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      age: updatedUser.age,
      gender: updatedUser.gender,
      role: updatedUser.role,
      token: generateToken(updatedUser._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser, sendOTP, verifyOTP, updateProfile };

