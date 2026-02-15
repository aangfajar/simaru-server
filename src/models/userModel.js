const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['ormawa', 'dosen', 'admin'],
        default: 'ormawa',
    },
    avatar: {
        type: String, // Kita simpan Link Gambarnya
        default: null // Kalau belum pasang foto, nilainya null
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);