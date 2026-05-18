const express = require('express');
const { registerUser, loginUser, sendOTP, verifyOTP, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.post('/signup', registerUser);
router.post('/login', loginUser);
router.post('/send-otp', sendOTP);
router.post('/verify-otp', verifyOTP);
router.put('/profile', protect, updateProfile);

module.exports = router;
