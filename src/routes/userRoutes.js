const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const upload = require('../middlewares/uploadMiddleware');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.post('/register', protect, adminOnly, userController.register);
router.post('/login', userController.login);
router.put('/avatar', protect, upload.single('avatar'), userController.updateAvatar);

module.exports = router;