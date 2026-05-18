const Game = require('../models/Game');

const getGames = async (req, res) => {
  try {
    const games = await Game.find().populate('players.user', 'name age gender');
    res.json(games);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createGame = async (req, res) => {
  try {
    const game = await Game.create(req.body);
    res.status(201).json(game);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const joinGame = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ message: 'Game not found' });
    
    const alreadyJoined = game.players.some(p => p.user && p.user.toString() === req.user._id.toString());
    if (alreadyJoined) {
      return res.status(400).json({ message: 'Already joined this game' });
    }
    
    if (game.players.length >= game.maxPlayers) {
      return res.status(400).json({ message: 'Game is full' });
    }

    const { name, phone, skillLevel } = req.body;
    if (!name || !phone || !skillLevel) {
      return res.status(400).json({ message: 'Name, phone, and skill level are required' });
    }

    game.players.push({
      user: req.user._id,
      name,
      phone,
      skillLevel
    });
    
    await game.save();
    res.json(game);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getGames, createGame, joinGame };
