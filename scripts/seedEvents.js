// Seed script to insert events from data/events.json into MongoDB
// Usage: set MONGO_URI in environment or .env, then run:
//   node scripts/seedEvents.js

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Event = require('../models/EventModel');
const events = require('../data/events.json');

async function seed() {
  try {
    await connectDB();

    console.log('Clearing existing events...');
    await Event.deleteMany({});

    console.log('Inserting events from data/events.json...');
    const inserted = await Event.insertMany(events);

    console.log(`Inserted ${inserted.length} events.`);
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB. Done.');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    try { await mongoose.disconnect(); } catch (e) {}
    process.exit(1);
  }
}

seed();
