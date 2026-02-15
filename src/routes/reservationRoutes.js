const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// --- FITUR USER ---
router.post('/', protect, reservationController.create);
router.get('/my', protect, reservationController.getMyHistory);
router.get('/room/:roomId', protect, reservationController.getByRoom);

// --- FITUR ADMIN ---
router.get('/all', protect, adminOnly, reservationController.getAll);
router.put('/process/:id', protect, adminOnly, reservationController.processStatus);

module.exports = router;