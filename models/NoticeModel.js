const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const gallarSchema = new mongoose.Schema({
    _id: { type: String, default: () => uuidv4().split('-')[0] },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    date: {
        type: Date, 
        required: true,
    },
    category: {
        type: String,
        required: true,
    }
}, { timestamps: true,versionKey: false })

const Notice = mongoose.model('Notice', gallarSchema);

module.exports = Notice;