const userService = require('../services/userService');
const User = require('../models/userModel');
const response = require('../utils/response');

const register = async (req, res) => {
    try {
        const user = await userService.registerUser(req.body);

        response(res, 201, true, 'Register user berhasil', {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            avatar: user.avatar
        });

    } catch (error) {
        response(res, 400, false, error.message, null);
    }
};

const login = async (req, res) => {
    try {
        const { identifier, password } = req.body;

        if (!identifier || !password) {
            return response(res, 400, false, 'Email dan Password wajib diisi!', null);
        }

        const { user, token } = await userService.loginUser({ identifier, password });

        response(res, 200, true, 'Login berhasil', {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            token: token
        });

    } catch (error) {
        response(res, 400, false, error.message, null);
    }
};

const updateAvatar = async (req, res) => {
    try {
        if (!req.file) {
            return response(res, 400, false, 'Silakan upload file gambar!', null);
        }

        // Buat URL Gambar Full
        // Contoh: http://localhost:5000/uploads/avatar-123.jpg
        const avatarUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

        // Update Database User
        // req.user.id didapat dari token middleware
        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            { avatar: avatarUrl },
            { new: true }
        );

        response(res, 200, true, 'Foto profil berhasil diupdate', {
            avatar: updatedUser.avatar
        });

    } catch (error) {
        response(res, 500, false, error.message, null);
    }
};

module.exports = { 
    register,
    login,
    updateAvatar
};