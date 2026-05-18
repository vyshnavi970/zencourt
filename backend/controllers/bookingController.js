const Booking = require('../models/Booking');
const Slot = require('../models/Slot');

const createBooking = async (req, res) => {
  const { courtId, slotId } = req.body;
  try {
    const slot = await Slot.findById(slotId);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });

    if (slot.bookedPlayers.length >= slot.maxPlayers) {
      return res.status(400).json({ message: 'Slot is full' });
    }

    if (slot.bookedPlayers.includes(req.user._id)) {
      return res.status(400).json({ message: 'Already booked this slot' });
    }

    const booking = await Booking.create({
      user: req.user._id,
      court: courtId,
      slot: slotId,
      paymentStatus: 'Pending'
    });

    slot.bookedPlayers.push(req.user._id);
    await slot.save();

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('court')
      .populate('slot');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const slot = await Slot.findById(booking.slot);
    if (slot) {
      slot.bookedPlayers = slot.bookedPlayers.filter(
        (userId) => userId.toString() !== booking.user.toString()
      );
      await slot.save();
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking cancelled' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, cancelBooking };
