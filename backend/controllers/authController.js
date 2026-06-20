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

const otpStore = {}; // Memory store for OTPs: { [phone]: { otp, expiresAt } }

const normalizePhone = (phone = '') => {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (phone.startsWith('+')) return `+${digits}`;
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  return `+${digits}`;
};

const sendOTP = async (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ message: 'Phone number is required' });

  const normalizedPhone = normalizePhone(phone);
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[normalizedPhone] = {
    otp,
    expiresAt: Date.now() + 10 * 60 * 1000
  };

  console.log('------------------------------------------');
  console.log(`📱 ATTEMPTING TO SEND SMS TO: ${normalizedPhone}`);
  console.log(`🔐 DYNAMIC OTP GENERATED: ${otp}`);

  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_PHONE_NUMBER;
  let sentSms = false;

  if (sid && token && from && !sid.includes('your_account_sid')) {
    try {
      const twilio = require('twilio')(sid, token);
      await twilio.messages.create({
        body: `Your ZenCourt verification code is: ${otp}. Valid for 10 minutes.`,
        from,
        to: normalizedPhone
      });
      sentSms = true;
      console.log('✅ REAL SMS SENT SUCCESSFULLY VIA TWILIO');
    } catch (err) {
      console.error('❌ TWILIO ERROR:', err.message);
    }
  } else {
    console.log('ℹ️ TWILIO not configured. Falling back to testing mode.');
  }
  console.log('------------------------------------------');

  const responsePayload = { message: 'OTP sent successfully' };
  if (!sentSms) {
    responsePayload.otp = otp;
  }
  res.json(responsePayload);
};

const verifyOTP = async (req, res) => {
  const { phone, otp, name } = req.body;
  if (!phone || !otp) {
    return res.status(400).json({ message: 'Phone and OTP are required' });
  }

  const normalizedPhone = normalizePhone(phone);
  const stored = otpStore[normalizedPhone];
  const allowTestOtp = process.env.ALLOW_TEST_OTP === 'true';

  if (!stored || (stored.otp !== otp && !(allowTestOtp && otp === '123456'))) {
    return res.status(400).json({ message: 'Invalid OTP' });
  }

  if (stored.expiresAt < Date.now()) {
    delete otpStore[normalizedPhone];
    return res.status(400).json({ message: 'OTP expired' });
  }

  delete otpStore[normalizedPhone];

  try {
    let user = await User.findOne({ phone: normalizedPhone });
    const normalizedName = name?.trim();

    if (!user) {
      const pseudoEmail = `${normalizedPhone.replace(/^\+/, '')}@zencourt.com`;
      user = await User.create({
        name: normalizedName || `User-${normalizedPhone.slice(-4)}`,
        email: pseudoEmail,
        phone: normalizedPhone,
        password: Math.random().toString(36).slice(-8),
        role: 'user'
      });
    } else if (normalizedName && user.name?.startsWith('User-')) {
      user.name = normalizedName;
      await user.save();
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

