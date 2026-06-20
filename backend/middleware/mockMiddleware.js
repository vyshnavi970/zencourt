// Helper to get a future date string N days from now
function futureDate(daysFromNow) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split('T')[0];
}

const mockData = {
  games: [
    // Beginner slots
    { _id: 'g1',  skillLevel: 'Beginner',     gameType: 'Singles', date: '2026-05-18',  time: '06:00 AM', maxPlayers: 2, players: [], location: 'HSR Sector 2' },
    { _id: 'g2',  skillLevel: 'Beginner',     gameType: 'Doubles', date: '2026-05-18',  time: '07:00 AM', maxPlayers: 4, players: [], location: 'HSR Sector 2' },
    { _id: 'g3',  skillLevel: 'Beginner',     gameType: 'Singles', date: '2026-05-19',  time: '08:00 AM', maxPlayers: 2, players: [], location: 'HSR Sector 2' },
    // Intermediate slots
    { _id: 'g4',  skillLevel: 'Intermediate', gameType: 'Doubles', date: '2026-05-18',  time: '09:00 AM', maxPlayers: 4, players: [], location: 'HSR Sector 2' },
    { _id: 'g5',  skillLevel: 'Intermediate', gameType: 'Singles', date: '2026-05-19',  time: '05:00 PM', maxPlayers: 2, players: [], location: 'HSR Sector 2' },
    { _id: 'g6',  skillLevel: 'Intermediate', gameType: 'Doubles', date: '2026-05-20',  time: '06:00 PM', maxPlayers: 4, players: [], location: 'HSR Sector 6' },
    // Advanced slots
    { _id: 'g7',  skillLevel: 'Advanced',     gameType: 'Singles', date: '2026-05-18',  time: '07:00 PM', maxPlayers: 2, players: [], location: 'HSR Sector 6' },
    { _id: 'g8',  skillLevel: 'Advanced',     gameType: 'Doubles', date: '2026-05-19',  time: '06:00 PM', maxPlayers: 4, players: [], location: 'HSR Sector 6' },
    { _id: 'g9',  skillLevel: 'Advanced',     gameType: 'Singles', date: '2026-05-21',  time: '08:00 AM', maxPlayers: 2, players: [], location: 'HSR Sector 2' },
    // Pro slots
    { _id: 'g10', skillLevel: 'Pro',          gameType: 'Doubles', date: '2026-05-18',  time: '05:00 PM', maxPlayers: 4, players: [], location: 'HSR Sector 6' },
    { _id: 'g11', skillLevel: 'Pro',          gameType: 'Singles', date: '2026-05-20',  time: '07:00 AM', maxPlayers: 2, players: [], location: 'HSR Sector 6' },
    { _id: 'g12', skillLevel: 'Pro',          gameType: 'Doubles', date: '2026-05-22',  time: '06:00 PM', maxPlayers: 4, players: [], location: 'HSR Sector 2' },
  ],
  courts: [
    { _id: '1', name: 'Court 1 (Alpha)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: true, slots: [
      { _id: 's1', startTime: new Date().setHours(17, 0, 0, 0), isBooked: false, maxPlayers: 4 },
      { _id: 's2', startTime: new Date().setHours(18, 0, 0, 0), isBooked: true, maxPlayers: 4 },
      { _id: 's3', startTime: new Date().setHours(19, 0, 0, 0), isBooked: false, maxPlayers: 4 }
    ] },
    { _id: '2', name: 'Court 2 (South)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: false, slots: [
      { _id: 's4', startTime: new Date().setHours(17, 0, 0, 0), isBooked: false, maxPlayers: 4 }
    ] },
    { _id: '3', name: 'Court 3 (West)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: true, slots: [] },
    { _id: '4', name: 'Court 4 (North)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: false, slots: [] },
    { _id: '5', name: 'Court 5 (Elite)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: true, slots: [] },
    { _id: '6', name: 'Court 6 (Open)', location: 'HSR Layout, Sector 2', price: 950, hasRecording: false, slots: [] }
  ],
  clinics: [
    {
      _id: 'c1',
      coachName: 'Sabari',
      title: 'Beginner Fundamentals Bootcamp',
      description: 'Learn the core basics of Pickleball with Coach Sabari. Perfect for first-timers!',
      days: ['Mon', 'Wed', 'Fri'],
      time: '06:00 AM',
      duration: '90 min',
      availableSeats: 12,
      enrolledUsers: [],
      price: 1500
    },
    {
      _id: 'c2',
      coachName: 'Sabari',
      title: 'Intermediate Skill Builder',
      description: 'Sharpen your dinking, serve and volley with Coach Sabari\'s intensive mid-week program.',
      days: ['Tue', 'Thu'],
      time: '07:00 AM',
      duration: '90 min',
      availableSeats: 12,
      enrolledUsers: [],
      price: 2000
    },
    {
      _id: 'c3',
      coachName: 'Sabari',
      title: 'Advanced Competitive Training',
      description: 'Pro-level drills, match strategy and video review with Coach Sabari. By invitation only.',
      days: ['Mon', 'Tue', 'Wed', 'Thu'],
      time: '05:00 PM',
      duration: '120 min',
      availableSeats: 12,
      enrolledUsers: [],
      price: 2500
    },
    {
      _id: 'c4',
      coachName: 'Sabari',
      title: 'Weekend Warriors Clinic',
      description: 'Full-day Saturday training for working professionals — all skill levels welcome!',
      days: ['Sat', 'Sun'],
      time: '08:00 AM',
      duration: '180 min',
      availableSeats: 12,
      enrolledUsers: [],
      price: 3000
    },
  ],
  events: [
    { _id: 'e1', name: 'HSR Summer Open 2026', date: '2026-06-15', time: '08:00 AM', entryFee: 1200, participants: [], type: 'Tournament' },
    { _id: 'e2', name: 'Pickleball Night League', date: '2026-05-20', time: '07:00 PM', entryFee: 800, participants: [], type: 'League' },
    { _id: 'e3', name: 'Beginners Mixer', date: '2026-05-25', time: '04:00 PM', entryFee: 500, participants: [], type: 'Social' },
    { _id: 'e4', name: 'Corporate Challenge', date: '2026-07-10', time: '09:00 AM', entryFee: 2000, participants: [], type: 'Corporate' }
  ]
};

const mockMiddleware = async (req, res, next) => {
  const mongoose = require('mongoose');

  // Always intercept clinic enroll — bypasses JWT protect middleware for mock tokens
  if (req.url.startsWith('/api/clinics/') && req.url.endsWith('/enroll') && req.method === 'POST') {
    const urlParts = req.url.split('/');
    const clinicId = urlParts[urlParts.length - 2];
    const clinic = mockData.clinics.find(c => c._id === clinicId);
    if (clinic) {
      const { name, phone, skillLevel } = req.body;
      const mockUserId = 'mock-user-123';
      const alreadyEnrolled = clinic.enrolledUsers.some(u => u.user === mockUserId);
      if (!alreadyEnrolled) {
        clinic.enrolledUsers.push({
          user: mockUserId,
          name: name || 'Zen User',
          phone: phone || '',
          skillLevel: skillLevel || 'Beginner'
        });
      }
    }
    return res.json({ message: 'Enrolled successfully!' });
  }

  if (mongoose.connection.readyState !== 1) {
    if (req.url === '/api/games' && req.method === 'GET') return res.json(mockData.games);
    if (req.url === '/api/games' && req.method === 'POST') {
      const { skillLevel, gameType, date, time, maxPlayers } = req.body;
      const newGame = {
        _id: 'g' + (mockData.games.length + 1),
        skillLevel,
        gameType,
        date,
        time,
        maxPlayers: parseInt(maxPlayers) || 4,
        players: [],
        location: 'HSR Sector 2'
      };
      mockData.games.push(newGame);
      return res.status(201).json(newGame);
    }
    if (req.url === '/api/courts' && req.method === 'GET') return res.json(mockData.courts);
    if (req.url === '/api/clinics' && req.method === 'GET') return res.json(mockData.clinics);
    if (req.url === '/api/events' && req.method === 'GET') return res.json(mockData.events);

    // Mock Authentication
    if (req.url === '/api/auth/send-otp' && req.method === 'POST') {
      const { phone } = req.body;
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      global.mockOtpStore = global.mockOtpStore || {};
      global.mockOtpStore[phone] = otp;

      console.log('------------------------------------------');
      console.log(`📱 [MOCK MODE] ATTEMPTING REAL SMS TO: ${phone}`);
      console.log(`🔐 DYNAMIC OTP GENERATED: ${otp}`);

      // TWILIO INTEGRATION
      const sid = process.env.TWILIO_ACCOUNT_SID;
      const token = process.env.TWILIO_AUTH_TOKEN;
      const from = process.env.TWILIO_PHONE_NUMBER;

      if (sid && token && from && !sid.includes('your_account_sid')) {
        try {
          const twilio = require('twilio')(sid, token);
          await twilio.messages.create({
            body: `Your ZenCourt verification code is: ${otp}. Valid for 10 minutes.`,
            from: from,
            to: phone.startsWith('+') ? phone : `+91${phone}`
          });
          console.log('✅ [MOCK MODE] REAL SMS SENT SUCCESSFULLY');
        } catch (err) {
          console.error('❌ [MOCK MODE] TWILIO ERROR:', err.message);
        }
      }
      console.log('------------------------------------------');
      return res.json({ 
        message: 'OTP sent successfully (Mock Mode)',
        otp: otp 
      });
    }

    if (req.url === '/api/auth/verify-otp' && req.method === 'POST') {
      const { phone, otp, isFirebase } = req.body;
      
      // If Firebase OTP is successfully verified on the client, skip otp verification code checks
      if (isFirebase) {
        return res.json({
          _id: 'mock-user-otp',
          name: 'Zen User',
          email: `${phone || 'user'}@zencourt.com`,
          phone,
          role: 'user',
          token: 'mock-jwt-token-otp-123'
        });
      }

      // Allow 123456 for easy testing in mock mode
      if (otp === '123456' || (global.mockOtpStore && global.mockOtpStore[phone] === otp)) {
        if (global.mockOtpStore) delete global.mockOtpStore[phone];
        return res.json({
          _id: 'mock-user-otp',
          name: 'Zen User',
          email: `${phone || 'user'}@zencourt.com`,
          phone,
          role: 'user',
          token: 'mock-jwt-token-otp-123'
        });
      }
      return res.status(400).json({ message: 'Invalid OTP (Mock Mode)' });
    }

    if ((req.url === '/api/auth/login' || req.url === '/api/auth/signup') && req.method === 'POST') {
      return res.json({
        _id: 'mock-user-123',
        name: 'Professional User',
        email: 'user@example.com',
        role: 'user',
        token: 'mock-jwt-token-xyz-123'
      });
    }

    if (req.url === '/api/auth/profile' && req.method === 'PUT') {
      const { name, age, gender, phone } = req.body;
      return res.json({
        _id: 'mock-user-profile',
        name: name || 'Zen User',
        email: `${phone || 'user'}@zencourt.com`,
        phone: phone || '',
        age: age || null,
        gender: gender || null,
        role: 'user',
        token: 'mock-jwt-token-profile-123'
      });
    }

    if (req.url === '/api/bookings' && req.method === 'POST') {
      return res.json({ message: 'Slot booked successfully (Mock Mode)' });
    }

    if (req.url === '/api/bookings/my-bookings' && req.method === 'GET') {
      const mockBookings = [
        {
          _id: 'bk1',
          court: { name: 'Center Court Alpha', location: 'HSR Layout, Sector 2' },
          slot: { startTime: new Date(Date.now() + 86400000).toISOString() },
          paymentStatus: 'Pay at Court',
          amount: 950
        },
        {
          _id: 'bk2',
          court: { name: 'Court 2 (South)', location: 'HSR Layout, Sector 2' },
          slot: { startTime: new Date(Date.now() + 2 * 86400000).toISOString() },
          paymentStatus: 'Completed',
          amount: 950
        }
      ];
      return res.json(mockBookings);
    }

    if (req.url.startsWith('/api/bookings/') && req.method === 'DELETE') {
      return res.json({ message: 'Booking cancelled (Mock Mode)' });
    }

    if (req.url.startsWith('/api/games/') && req.url.endsWith('/join')) {
      const urlParts = req.url.split('/');
      const gameId = urlParts[urlParts.length - 2];
      const game = mockData.games.find(g => g._id === gameId);
      if (game) {
        const { name, phone, skillLevel } = req.body;
        const mockUserId = 'mock-user-123';
        const alreadyJoined = game.players.some(p => p.user === mockUserId);
        if (!alreadyJoined) {
          game.players.push({
            user: mockUserId,
            name: name || 'Zen User',
            phone: phone || '',
            skillLevel: skillLevel || 'Beginner'
          });
        }
      }
      return res.json({ message: 'Joined successfully (Mock Mode)' });
    }

    if (req.url.startsWith('/api/clinics/') && req.url.endsWith('/enroll')) {
      const urlParts = req.url.split('/');
      const clinicId = urlParts[urlParts.length - 2];
      const clinic = mockData.clinics.find(c => c._id === clinicId);
      if (clinic) {
        const { name, phone, skillLevel } = req.body;
        const mockUserId = 'mock-user-123';
        const alreadyEnrolled = clinic.enrolledUsers.some(u => u.user === mockUserId);
        if (!alreadyEnrolled) {
          clinic.enrolledUsers.push({
            user: mockUserId,
            name: name || 'Zen User',
            phone: phone || '',
            skillLevel: skillLevel || 'Beginner'
          });
        }
      }
      return res.json({ message: 'Enrolled successfully (Mock Mode)' });
    }

    if (req.url === '/api/auth/profile' && req.method === 'PUT') {
      const { name, age, gender, phone, skillLevel } = req.body;
      return res.json({
        _id: 'mock-user-profile',
        name: name || 'Zen User',
        email: `${phone || 'user'}@zencourt.com`,
        phone: phone || '',
        age: age || null,
        gender: gender || null,
        skillLevel: skillLevel || 'Beginner',
        role: 'user',
        token: 'mock-jwt-token-profile-123'
      });
    }
  }
  next();
};

module.exports = mockMiddleware;
