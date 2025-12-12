const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const teacherSchema = new mongoose.Schema({
    _id: { type: String, default: () => uuidv4().split('-')[0] },
    name: {
        type: String,
        required: true,
    },
    subject: {
        type: String,
        required: true,
    },
    desigantion: {
        type: String,
        required: true,
    },
    bio: {
        type: String, 
        required: true,
    },
    image: {
        type: String,
        required: true,
    }
}, { timestamps: true,versionKey: false })

const Teacher = mongoose.model('Teacher', teacherSchema);

module.exports = Teacher;