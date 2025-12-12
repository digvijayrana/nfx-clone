// Seed script to insert notices from data/notice.json into MongoDB
// Usage: set MONGO_URI in environment or .env, then run:
//   node scripts/seedNotice.js

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Notice = require('../models/NoticeModel');
const notices = require('../data/notice.json');

async function seed() {
  try {
    await connectDB();

    console.log('Clearing existing notices...');
    await Notice.deleteMany({});

    console.log('Inserting notices from data/notice.json...');
    const inserted = await Notice.insertMany(notices);

    console.log(`Inserted ${inserted.length} notices.`);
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
