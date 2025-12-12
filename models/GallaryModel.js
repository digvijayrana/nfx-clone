const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const gallarSchema = new mongoose.Schema({
    _id: { type: String, default: () => uuidv4().split('-')[0] },
    title: {
        type: String,
        required: true,
    },
    imageUrl: {
        type: String,
        required: true,
    },
    date: {
        type: Date, 
        required: true,
    }
}, { timestamps: true ,versionKey: false})

const Gallary = mongoose.model('Gallary', gallarSchema);

module.exports = Gallary;