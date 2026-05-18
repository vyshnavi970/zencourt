const express = require('express');
const { getCourts, createCourt, createSlot } = require('../controllers/courtController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.route('/').get(getCourts).post(protect, admin, createCourt);
router.route('/:courtId/slots').post(protect, admin, createSlot);

module.exports = router;
