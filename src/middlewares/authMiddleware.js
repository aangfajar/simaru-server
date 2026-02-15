const jwt = require('jsonwebtoken');
const response = require('../utils/response');

const protect = (req, res, next) => {
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
            next();
        } catch (error) {
            return response(res, 401, false, 'Token tidak valid, akses ditolak!', null);
        }
    }

    if (!token) {
        return response(res, 401, false, 'Tidak ada token, otorisasi gagal!', null);
    }
};

const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        return response(res, 403, false, 'Akses dilarang! Hanya Admin yang boleh akses.', null);
    }
};

module.exports = { protect, adminOnly };