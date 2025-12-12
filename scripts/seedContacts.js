// Simple seed script to insert dummy Contact documents into MongoDB
// Usage: Set `MONGO_URI` in your environment (or in a .env file), then run:
//    node scripts/seedContacts.js

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Contact = require('../models/ContactModel');

const contacts = [
  {
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    phone: 9123456780,
    subject: 'Admission Inquiry',
    message: 'I would like to know about admissions for 2026.'
  },
  {
    name: 'Bob Singh',
    email: 'bob.singh@example.com',
    phone: 9876543210,
    subject: 'Fee Structure',
    message: 'Please share the fee structure for grade 10.'
  },
  {
    name: 'Carla Fernandes',
    email: 'carla.f@example.com',
    phone: 9988776655,
    subject: 'Event Participation',
    message: 'Can my child participate in the inter-school science fair?'
  },
  {
    name: 'David Kumar',
    email: 'david.kumar@example.com',
    phone: 9012345678,
    subject: 'Transport Facility',
    message: 'Is there a school bus route near my area?'
  },
  {
    name: 'Esha Roy',
    email: 'esha.roy@example.com',
    phone: 9234567890,
    subject: 'Scholarship',
    message: 'How can I apply for scholarships?'
  }
];

async function seed() {
  try {
    // Connect using your existing connectDB helper
    await connectDB();

    console.log('Clearing existing contacts...');
    await Contact.deleteMany({});

    console.log('Inserting dummy contacts...');
    const inserted = await Contact.insertMany(contacts);

    console.log(`Inserted ${inserted.length} contacts.`);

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
