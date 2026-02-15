const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

// --- PUBLIC ACCESS (Tetap butuh login) ---
router.get('/', protect, roomController.getAll);
router.get('/:id', protect, roomController.getDetail);

// --- ADMIN ONLY ACCESS ---
router.post('/', protect, adminOnly, upload.single('image'), roomController.create);
router.put('/:id', protect, adminOnly, upload.single('image'), roomController.update);
router.delete('/:id', protect, adminOnly, roomController.remove);

module.exports = router;