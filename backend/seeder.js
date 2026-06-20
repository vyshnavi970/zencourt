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

const importData = async () => {
  try {
    await connectDB();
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
      { name: 'Court 1 (Alpha)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: true },
      { name: 'Court 2 (South)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: false },
      { name: 'Court 3 (West)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: true },
      { name: 'Court 4 (North)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: false },
      { name: 'Court 5 (Elite)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: true },
      { name: 'Court 6 (Open)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: false }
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

    // Create Games (Matches)
    await Game.create([
      // Beginner
      { skillLevel: 'Beginner', gameType: 'Singles', date: '2026-05-18', time: '06:00 AM', maxPlayers: 2, players: [] },
      { skillLevel: 'Beginner', gameType: 'Doubles', date: '2026-05-18', time: '07:00 AM', maxPlayers: 4, players: [] },
      { skillLevel: 'Beginner', gameType: 'Singles', date: '2026-05-19', time: '08:00 AM', maxPlayers: 2, players: [] },
      // Intermediate
      { skillLevel: 'Intermediate', gameType: 'Doubles', date: '2026-05-18', time: '09:00 AM', maxPlayers: 4, players: [] },
      { skillLevel: 'Intermediate', gameType: 'Singles', date: '2026-05-19', time: '05:00 PM', maxPlayers: 2, players: [] },
      { skillLevel: 'Intermediate', gameType: 'Doubles', date: '2026-05-20', time: '06:00 PM', maxPlayers: 4, players: [] },
      // Advanced
      { skillLevel: 'Advanced', gameType: 'Singles', date: '2026-05-18', time: '07:00 PM', maxPlayers: 2, players: [] },
      { skillLevel: 'Advanced', gameType: 'Doubles', date: '2026-05-19', time: '06:00 PM', maxPlayers: 4, players: [] },
      { skillLevel: 'Advanced', gameType: 'Singles', date: '2026-05-21', time: '08:00 AM', maxPlayers: 2, players: [] },
      // Pro
      { skillLevel: 'Pro', gameType: 'Doubles', date: '2026-05-18', time: '05:00 PM', maxPlayers: 4, players: [] },
      { skillLevel: 'Pro', gameType: 'Singles', date: '2026-05-20', time: '07:00 AM', maxPlayers: 2, players: [] },
      { skillLevel: 'Pro', gameType: 'Doubles', date: '2026-05-22', time: '06:00 PM', maxPlayers: 4, players: [] }
    ]);

    console.log('✅ Industry Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importData();