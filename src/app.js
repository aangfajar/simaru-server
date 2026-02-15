const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const userRoutes = require('./routes/userRoutes');
const roomRoutes = require('./routes/roomRoutes');
const reservationRoutes = require('./routes/reservationRoutes');
const path = require('path');

const app = express();

// Middleware
app.use(express.json()); // Supaya bisa baca JSON dari body request
app.use(cors());         // Buka akses untuk frontend
app.use(helmet());       // Security header
app.use(morgan('dev'));  // Log request di terminal
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Route Percobaan (Health Check)
app.get('/', (req, res) => {
    res.send('API Room Booking Ready! 🚀');
});
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/api/users', userRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/reservations', reservationRoutes);

module.exports = app;