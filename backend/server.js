const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Mock Data Fallback (for when DB is not connected)
app.use(require('./middleware/mockMiddleware'));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/courts', require('./routes/courtRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/games', require('./routes/gameRoutes'));
app.use('/api/clinics', require('./routes/clinicRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));

// Serve frontend
app.use(express.static(path.join(__dirname, '../frontend/dist')));

app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.resolve(__dirname, '../frontend/dist', 'index.html'));
});

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, '0.0.0.0', () => console.log(`Server running on http://localhost:${PORT}`));

// Socket.IO Setup
const io = require('socket.io')(server, {
  cors: {
    origin: "*", // Adjust for production
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('join_match', (matchId) => {
    socket.join(matchId);
    console.log(`User joined match: ${matchId}`);
  });

  socket.on('send_message', (data) => {
    // Broadcast to everyone in the match
    io.to(data.matchId).emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// Keep process alive if DB fails and event loop empties (safeguard)
setInterval(() => {}, 1000 * 60 * 60);
