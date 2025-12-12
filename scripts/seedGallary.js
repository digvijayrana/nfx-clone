// Seed script to insert gallery items from data/gallary.json into MongoDB
// Usage: set MONGO_URI in environment or .env, then run:
//   node scripts/seedGallary.js

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Gallary = require('../models/GallaryModel');
const items = require('../data/gallary.json');

async function seed() {
  try {
    await connectDB();

    console.log('Clearing existing gallary items...');
    await Gallary.deleteMany({});

    console.log('Inserting gallary items from data/gallary.json...');
    const inserted = await Gallary.insertMany(items);

    console.log(`Inserted ${inserted.length} items.`);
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
