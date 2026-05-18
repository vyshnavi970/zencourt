const Court = require('../models/Court');
const Slot = require('../models/Slot');

const getCourts = async (req, res) => {
  try {
    const courts = await Court.find().populate('slots');
    res.json(courts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createCourt = async (req, res) => {
  const { name, location } = req.body;
  try {
    const court = await Court.create({ name, location });
    res.status(201).json(court);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createSlot = async (req, res) => {
  const { courtId } = req.params;
  const { time, date, maxPlayers } = req.body;
  try {
    const slot = await Slot.create({ time, date, maxPlayers, court: courtId });
    await Court.findByIdAndUpdate(courtId, { $push: { slots: slot._id } });
    res.status(201).json(slot);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCourts, createCourt, createSlot };
