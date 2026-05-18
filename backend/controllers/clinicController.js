const Clinic = require('../models/Clinic');

const getClinics = async (req, res) => {
  try {
    const clinics = await Clinic.find().populate('enrolledUsers.user', 'name');
    res.json(clinics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createClinic = async (req, res) => {
  try {
    const clinic = await Clinic.create(req.body);
    res.status(201).json(clinic);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const enrollClinic = async (req, res) => {
  try {
    const clinic = await Clinic.findById(req.params.id);
    if (!clinic) return res.status(404).json({ message: 'Clinic not found' });
    
    const alreadyEnrolled = clinic.enrolledUsers.some(u => u.user && u.user.toString() === req.user._id.toString());
    if (alreadyEnrolled) {
      return res.status(400).json({ message: 'Already enrolled' });
    }
    
    if (clinic.enrolledUsers.length >= clinic.availableSeats) {
      return res.status(400).json({ message: 'Clinic is full' });
    }

    const { name, phone, skillLevel } = req.body;
    if (!name || !phone || !skillLevel) {
      return res.status(400).json({ message: 'Name, phone, and skill level are required' });
    }

    clinic.enrolledUsers.push({
      user: req.user._id,
      name,
      phone,
      skillLevel
    });
    
    await clinic.save();
    res.json(clinic);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getClinics, createClinic, enrollClinic };
