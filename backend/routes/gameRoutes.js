const express = require('express');
const { getGames, createGame, joinGame } = require('../controllers/gameController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.route('/').get(getGames).post(protect, admin, createGame);
router.route('/:id/join').post(protect, joinGame);

module.exports = router;
