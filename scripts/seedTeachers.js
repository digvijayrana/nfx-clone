// Seed script to insert teacher documents from data/teachers.json into MongoDB
// Usage: set MONGO_URI in environment or .env, then run:
//   node scripts/seedTeachers.js

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Teacher = require('../models/TeacherModel');
const teachers = require('../data/teachers.json');

async function seed() {
  try {
    await connectDB();

    console.log('Clearing existing teachers...');
    await Teacher.deleteMany({});

    console.log('Inserting teachers from data/teachers.json...');
    const inserted = await Teacher.insertMany(teachers);

    console.log(`Inserted ${inserted.length} teachers.`);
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
