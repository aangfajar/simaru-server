const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    room_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Room',
        required: true
    },
    purpose: {
        type: String,
        required: true
    },
    start_time: {
        type: Date,
        required: true
    },
    end_time: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected', 'cancelled', 'completed'],
        default: 'pending'
    },
    approval_info: {
        approved_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
        },
        reason: { type: String },
        decision_date: { type: Date }
    }
}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema);