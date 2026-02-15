const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    room_name: {
        type: String,
        required: true,
        unique: true
    },
    location: {
        type: String,
        required: true
    },
    capacity: {
        type: Number,
        required: true
    },
    facilities: {
        type: [String],
        default: []
    },
    description: {
        type: String
    },
    status: {
        type: String,
        enum: ['tersedia', 'maintenance'],
        default: 'tersedia'
    },
    image_url: {
        type: String,
        default: 'https://via.placeholder.com/150'
    }
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);