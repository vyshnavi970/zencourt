const mongoose = require('mongoose');
const seedDatabase = require('./localDb');
const Court = require('../models/Court');

const connectDB = async () => {
  const connectWithUri = async (uri) => {
    return await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
  };

  const ensureSeeded = async () => {
    const count = await Court.countDocuments();
    if (count === 0) {
      console.log('🌱 Database is empty, seeding initial data...');
      await seedDatabase();
    } else {
      console.log(`🌱 Database already seeded with ${count} courts.`);
    }
  };

  try {
    if (!process.env.MONGO_URI || process.env.MONGO_URI.includes('your_connection_string')) {
      throw new Error('No valid MONGO_URI in .env');
    }
    const conn = await connectWithUri(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    await ensureSeeded();
    return;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
  }

  if (process.env.MONGO_URI_LOCAL) {
    try {
      const conn = await connectWithUri(process.env.MONGO_URI_LOCAL);
      console.log(`Local MongoDB Connected: ${conn.connection.host}`);
      await ensureSeeded();
      return;
    } catch (localError) {
      console.error(`Local MongoDB Connection Error: ${localError.message}`);
    }
  }

  console.log('🔄 Launching in-memory MongoDB server for local testing...');
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();

    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
    console.log(`🚀 Local In-Memory MongoDB Connected: ${conn.connection.host}`);

    await seedDatabase();
  } catch (memError) {
    console.error(`❌ Failed to start in-memory MongoDB: ${memError.message}`);
    console.log('⚠️  Running in MOCK MODE — all API responses use static local data');
    // Let the mock middleware handle requests
  }
};

module.exports = connectDB;
