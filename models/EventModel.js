const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const eventSchema = new mongoose.Schema({
    _id: { type: String, default: () => uuidv4().split('-')[0] },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    shortDescription: {
        type: String,
        required: true,
    },
    date: {
        type: Date, 
        required: true,
    },
    location: {
        type: String,
        required: true,
    }
}, { timestamps: true ,versionKey: false})

const Event = mongoose.model('Event', eventSchema);

module.exports = Event;