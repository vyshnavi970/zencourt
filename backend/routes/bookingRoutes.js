const express = require('express');
const { createBooking, getMyBookings, cancelBooking } = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.route('/').post(protect, createBooking).get(protect, getMyBookings);
router.route('/:id').delete(protect, cancelBooking);

module.exports = router;
