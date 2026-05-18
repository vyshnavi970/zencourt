const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Court = require('./models/Court');
const Slot = require('./models/Slot');
const Game = require('./models/Game');
const Clinic = require('./models/Clinic');
const Event = require('./models/Event');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Court.deleteMany();
    await Slot.deleteMany();
    await Game.deleteMany();
    await Clinic.deleteMany();
    await Event.deleteMany();

    // Create Admin
    const adminUser = await User.create({
      name: 'Zen Admin',
      email: 'admin@zencourt.com',
      password: 'password123',
      role: 'admin',
      phone: '+919999999999'
    });

    // Create Courts
    const courts = await Court.create([
      { name: 'Neon Premium Court', location: 'HSR Sector 2', price: 950 },
      { name: 'Elite Glass Court', location: 'HSR Sector 6', price: 1200 },
      { name: 'Public Arena', location: 'HSR Sector 4', price: 600 }
    ]);

    // Create Slots
    for (const court of courts) {
      const today = new Date();
      for (let i = 6; i < 22; i += 1) {
        const slotDate = new Date(today);
        slotDate.setHours(i, 0, 0, 0);
        
        const slot = await Slot.create({
          court: court._id,
          startTime: slotDate,
          endTime: new Date(slotDate.getTime() + 60 * 60 * 1000),
          maxPlayers: 4,
          isBooked: false
        });
        
        court.slots.push(slot._id);
      }
      await court.save();
    }

    // Create Tournaments
    await Event.create([
      { name: 'HSR Summer Smash 2026', date: '2026-06-15', time: '08:00 AM', location: 'HSR Sector 2', entryFee: 1500, type: 'Tournament' },
      { name: 'Night League Season 1', date: '2026-05-20', time: '07:00 PM', location: 'HSR Sector 6', entryFee: 1000, type: 'League' }
    ]);

    // Create Clinics
    await Clinic.create([
      { coachName: 'Sabari', title: 'Pro Pickleball Academy', description: 'Advanced tactics and drilling', days: ['Mon', 'Wed', 'Fri'], time: '06:00 AM', price: 2500, availableSeats: 12 }
    ]);

    console.log('✅ Industry Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importData();