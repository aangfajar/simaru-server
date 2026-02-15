const roomService = require('../services/roomService');
const response = require('../utils/response');

const create = async (req, res) => {
    try {
        // 1. Ambil data teks dari body
        let roomData = { ...req.body };

        // 2. Cek apakah ada file gambar diupload?
        if (req.file) {
            const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
            roomData.image_url = url;
        }

        // 3. Parsing Data (Karena FormData mengubah semuanya jadi string)
        // Fasilitas dikirim sebagai string "AC, WiFi", kita ubah jadi Array
        if (typeof roomData.facilities === 'string') {
            roomData.facilities = roomData.facilities.split(',').map(f => f.trim()).filter(f => f);
        }
        
        // Kapasitas pastikan jadi angka
        if (roomData.capacity) {
            roomData.capacity = Number(roomData.capacity);
        }

        const room = await roomService.createRoom(roomData);
        response(res, 201, true, 'Ruangan berhasil ditambahkan', room);
    } catch (error) {
        response(res, 400, false, error.message, null);
    }
};

const getAll = async (req, res) => {
    try {
        const rooms = await roomService.getAllRooms();
        response(res, 200, true, 'Data ruangan berhasil diambil', rooms);
    } catch (error) {
        response(res, 500, false, error.message, null);
    }
};

const getDetail = async (req, res) => {
    try {
        const room = await roomService.getRoomById(req.params.id);
        response(res, 200, true, 'Detail ruangan ditemukan', room);
    } catch (error) {
        response(res, 404, false, error.message, null);
    }
};

const update = async (req, res) => {
    try {
        let roomData = { ...req.body };

        // Cek update gambar
        if (req.file) {
            const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
            roomData.image_url = url;
        }

        // Parsing data sama seperti create
        if (typeof roomData.facilities === 'string') {
            roomData.facilities = roomData.facilities.split(',').map(f => f.trim()).filter(f => f);
        }
        if (roomData.capacity) {
            roomData.capacity = Number(roomData.capacity);
        }

        const room = await roomService.updateRoom(req.params.id, roomData);
        response(res, 200, true, 'Ruangan berhasil diupdate', room);
    } catch (error) {
        response(res, 400, false, error.message, null);
    }
};

const remove = async (req, res) => {
    try {
        await roomService.deleteRoom(req.params.id);
        response(res, 200, true, 'Ruangan berhasil dihapus', null);
    } catch (error) {
        response(res, 400, false, error.message, null);
    }
};

module.exports = { create, getAll, getDetail, update, remove };