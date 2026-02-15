const reservationRepository = require('../repositories/reservationRepository');
const roomRepository = require('../repositories/roomRepository'); // Kita butuh ini buat cek room ada gak

// 1. Buat Reservasi (User)
const createReservation = async (userId, reservationData) => {
    const { room_id, start_time, end_time, purpose } = reservationData;

    // A. Validasi Waktu Dasar
    const start = new Date(start_time);
    const end = new Date(end_time);

    if (start >= end) {
        throw new Error('Jam selesai harus lebih akhir dari jam mulai!');
    }
    
    // (Opsional) Cek apakah tanggalnya di masa lalu?
    if (start < new Date()) {
        throw new Error('Tidak bisa meminjam di tanggal yang sudah lewat!');
    }

    // B. Cek Apakah Ruangannya Ada?
    const room = await roomRepository.getRoomById(room_id);
    if (!room) {
        throw new Error('Ruangan tidak ditemukan!');
    }

    // C. CEK BENTROK (Fitur Utama)
    // Kita panggil fungsi sakti yang tadi kita buat di Repo
    const isConflict = await reservationRepository.checkRoomAvailability(room_id, start, end);
    
    if (isConflict) {
        throw new Error('Ruangan sudah dipinjam di jam tersebut! Silakan pilih jam lain.');
    }

    // D. Kalau Lolos Semua Cek, Simpan!
    const newReservation = await reservationRepository.createReservation({
        user_id: userId, // Ambil dari Token
        room_id,
        purpose,
        start_time: start,
        end_time: end,
        status: 'pending' // Default pending tunggu admin
    });

    return newReservation;
};

// 2. Lihat History Reservasi Saya (User)
const getMyReservations = async (userId) => {
    return await reservationRepository.getAllReservations({ user_id: userId });
};

// 3. Lihat Semua Reservasi (Admin)
const getAllReservations = async (filter ={}) => {
    return await reservationRepository.getAllReservations(filter);
};

// 4. Proses Approval/Rejection (Admin)
const processReservation = async (reservationId, adminId, status, reason) => {
    // Cek reservasi ada gak
    const reservation = await reservationRepository.getReservationById(reservationId);
    if (!reservation) throw new Error('Data reservasi tidak ditemukan');

    // Siapkan data approval
    const approvalData = {
        approved_by: adminId,
        reason: reason || (status === 'approved' ? 'Disetujui Admin' : 'Ditolak Admin'),
        decision_date: new Date()
    };

    return await reservationRepository.updateReservationStatus(reservationId, status, approvalData);
};

module.exports = {
    createReservation,
    getMyReservations,
    getAllReservations,
    processReservation
};