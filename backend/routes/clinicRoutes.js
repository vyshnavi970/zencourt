const express = require('express');
const { getClinics, createClinic, enrollClinic } = require('../controllers/clinicController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.route('/').get(getClinics).post(protect, admin, createClinic);
router.route('/:id/enroll').post(protect, enrollClinic);

module.exports = router;
