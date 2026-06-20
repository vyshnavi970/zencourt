const User = require('../models/User');
const Court = require('../models/Court');
const Slot = require('../models/Slot');
const Clinic = require('../models/Clinic');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const Game = require('../models/Game');

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Clear existing data
    await User.deleteMany({});
    await Court.deleteMany({});
    await Slot.deleteMany({});
    await Clinic.deleteMany({});
    await Event.deleteMany({});
    await Booking.deleteMany({});
    await Game.deleteMany({});

    // Create Admin User
    const adminUser = await User.create({
      name: 'Zen Admin',
      email: 'admin@zencourt.com',
      password: 'password123',
      role: 'admin',
      phone: '+919999999999',
      skillLevel: 'Pro',
      points: 5000
    });

    // Create sample players
    const sampleUsers = await User.create([
      {
        name: 'Riya Sharma',
        email: 'riya.sharma@zencourt.com',
        password: 'RiyaPass123',
        phone: '+919876543210',
        age: 24,
        gender: 'Female',
        skillLevel: 'Pro',
        points: 1240
      },
      {
        name: 'Aditya Kumar',
        email: 'aditya.kumar@zencourt.com',
        password: 'AdityaPass123',
        phone: '+919812345678',
        age: 28,
        gender: 'Male',
        skillLevel: 'Advanced',
        points: 980
      },
      {
        name: 'Nisha Patel',
        email: 'nisha.patel@zencourt.com',
        password: 'NishaPass123',
        phone: '+919898989898',
        age: 22,
        gender: 'Female',
        skillLevel: 'Intermediate',
        points: 720
      }
    ]);

    // Create realistic court inventory
    const courts = await Court.create([
      {
        name: 'Court 1 (Alpha)',
        location: 'HSR Layout, Sector 2',
        price: 950,
        surface: 'Wood',
        lighting: true,
        hasRecording: true,
        rating: 4.9
      },
      {
        name: 'Court 2 (South)',
        location: 'HSR Layout, Sector 2',
        price: 950,
        surface: 'Synthetic',
        lighting: true,
        hasRecording: false,
        rating: 4.8
      },
      {
        name: 'Court 3 (West)',
        location: 'HSR Layout, Sector 2',
        price: 950,
        surface: 'Acrylic',
        lighting: false,
        hasRecording: true,
        rating: 4.5
      },
      {
        name: 'Court 4 (North)',
        location: 'HSR Layout, Sector 2',
        price: 950,
        surface: 'Hardcourt',
        lighting: true,
        hasRecording: false,
        rating: 4.7
      },
      {
        name: 'Court 5 (Elite)',
        location: 'HSR Layout, Sector 2',
        price: 950,
        surface: 'Cushion',
        lighting: false,
        hasRecording: true,
        rating: 4.4
      },
      {
        name: 'Court 6 (Open)',
        location: 'HSR Layout, Sector 2',
        price: 950,
        surface: 'Hardcourt',
        lighting: true,
        hasRecording: false,
        rating: 4.3
      }
    ]);

    console.log(`✅ Created ${courts.length} courts`);

    for (const court of courts) {
      const today = new Date();
      const slotsToCreate = [];

      for (let i = 8; i <= 20; i += 1) {
        const slotDate = new Date(today);
        slotDate.setHours(i, 0, 0, 0);

        slotsToCreate.push({
          court: court._id,
          startTime: slotDate,
          endTime: new Date(slotDate.getTime() + 60 * 60 * 1000),
          maxPlayers: 4,
          isBooked: false,
          time: `${i.toString().padStart(2, '0')}:00`,
          date: today.toISOString().split('T')[0]
        });
      }

      const slots = await Slot.create(slotsToCreate);
      court.slots = slots.map(s => s._id);
      await court.save();
    }

    console.log('✅ Created slots for all courts');

    // Create sample bookings for realistic recent history
    const allSlots = await Slot.find({}).limit(4);
    if (allSlots.length >= 3) {
      await Booking.create([
        {
          user: sampleUsers[0]._id,
          court: courts[0]._id,
          slot: allSlots[0]._id,
          paymentStatus: 'Completed'
        },
        {
          user: sampleUsers[1]._id,
          court: courts[1]._id,
          slot: allSlots[1]._id,
          paymentStatus: 'Completed'
        },
        {
          user: sampleUsers[2]._id,
          court: courts[2]._id,
          slot: allSlots[2]._id,
          paymentStatus: 'Pending'
        }
      ]);

      await Promise.all(allSlots.slice(0, 3).map((slot, index) => {
        slot.bookedPlayers.push(sampleUsers[index]._id);
        return slot.save();
      }));

      console.log('✅ Created sample bookings');
    }

    await Event.create([
      {
        name: 'HSR Open Doubles 2026',
        date: '2026-07-10',
        time: '09:00 AM',
        location: 'HSR Pro Arena',
        entryFee: 1500,
        type: 'Tournament',
        participants: [sampleUsers[0]._id, sampleUsers[1]._id]
      },
      {
        name: 'Friday Night Smash',
        date: '2026-07-16',
        time: '07:00 PM',
        location: 'Glow Night Court',
        entryFee: 1200,
        type: 'League',
        participants: [sampleUsers[2]._id]
      },
      {
        name: 'Weekend Challenger Cup',
        date: '2026-07-24',
        time: '05:00 PM',
        location: 'Centennial Outdoor Court',
        entryFee: 1000,
        type: 'Friendly',
        participants: []
      }
    ]);

    await Clinic.create([
      {
        coachName: 'Sabari',
        title: 'Weekend Smash Camp',
        description: 'High-intensity drills, serve practice and match strategy for competitive players.',
        days: ['Sat', 'Sun'],
        time: '08:00 AM',
        price: 1800,
        availableSeats: 14,
        enrolledUsers: [
          {
            user: sampleUsers[1]._id,
            name: sampleUsers[1].name,
            phone: sampleUsers[1].phone,
            skillLevel: sampleUsers[1].skillLevel
          }
        ]
      },
      {
        coachName: 'Sabari',
        title: 'Beginner Fundamentals',
        description: 'Learn footwork, shot selection, and court awareness in a supportive group setting.',
        days: ['Mon', 'Wed', 'Fri'],
        time: '06:30 PM',
        price: 1200,
        availableSeats: 12,
        enrolledUsers: [
          {
            user: sampleUsers[2]._id,
            name: sampleUsers[2].name,
            phone: sampleUsers[2].phone,
            skillLevel: sampleUsers[2].skillLevel
          }
        ]
      },
      {
        coachName: 'Sabari',
        title: 'Advanced Match Tactics',
        description: 'Designed for advanced and pro players who want to sharpen their competitive edge.',
        days: ['Tue', 'Thu'],
        time: '07:30 PM',
        price: 2200,
        availableSeats: 10,
        enrolledUsers: []
      }
    ]);

    console.log('✅ Database seeded successfully!');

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

    console.log('✅ Created 12 game matches');
  } catch (error) {
    console.error('❌ Failed to seed database:', error);
  }
};

module.exports = seedDatabase;
