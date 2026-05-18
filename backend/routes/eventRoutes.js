const express = require('express');
const { getEvents, createEvent, registerEvent } = require('../controllers/eventController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.route('/').get(getEvents).post(protect, admin, createEvent);
router.route('/:id/register').post(protect, registerEvent);

module.exports = router;
