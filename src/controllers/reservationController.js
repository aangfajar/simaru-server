const reservationService = require('../services/reservationService');
const response = require('../utils/response');

// User Mengajukan Peminjaman
const create = async (req, res) => {
    try {
        // req.user.id didapat dari Middleware 'protect'
        const userId = req.user.id; 
        
        const result = await reservationService.createReservation(userId, req.body);
        response(res, 201, true, 'Permintaan peminjaman berhasil dibuat', result);
    } catch (error) {
        response(res, 400, false, error.message, null);
    }
};

// User Melihat History Sendiri
const getMyHistory = async (req, res) => {
    try {
        const userId = req.user.id;
        const result = await reservationService.getMyReservations(userId);
        response(res, 200, true, 'History peminjaman berhasil diambil', result);
    } catch (error) {
        response(res, 500, false, error.message, null);
    }
};

// Admin Melihat Semua Request
const getAll = async (req, res) => {
    try {
        const result = await reservationService.getAllReservations();
        response(res, 200, true, 'Semua data peminjaman berhasil diambil', result);
    } catch (error) {
        response(res, 500, false, error.message, null);
    }
};

// Admin Mengubah Status (Approve/Reject)
const processStatus = async (req, res) => {
    try {
        const { id } = req.params; // ID Reservasi dari URL
        const { status, reason } = req.body; // Status baru dari Body
        const adminId = req.user.id; // ID Admin dari Token

        // Validasi input status biar gak aneh-aneh
        if (!['approved', 'rejected', 'cancelled'].includes(status)) {
            return response(res, 400, false, 'Status tidak valid! (approved/rejected/cancelled)', null);
        }

        const result = await reservationService.processReservation(id, adminId, status, reason);
        response(res, 200, true, `Reservasi berhasil diubah menjadi ${status}`, result);

    } catch (error) {
        response(res, 400, false, error.message, null);
    }
};

const getByRoom = async (req, res) => {
    try {
        const { roomId } = req.params;

        const bookings = await reservationService.getAllReservations({ 
            room_id: roomId,
            status: { $in: ['approved'] }
        });

        response(res, 200, true, 'Data jadwal ruangan berhasil diambil', bookings);
    } catch (error) {
        response(res, 500, false, error.message, null);
    }
};

module.exports = { create, getMyHistory, getAll, processStatus, getByRoom };