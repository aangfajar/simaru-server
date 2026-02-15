const roomRepository = require('../repositories/roomRepository');

const createRoom = async (roomData) => {
    const existingRoom = await roomRepository.findRoomByName(roomData.room_name);
    if (existingRoom) {
        throw new Error('Nama ruangan sudah ada! Gunakan nama lain.');
    }
    
    return await roomRepository.createRoom(roomData);
};

const getAllRooms = async () => {
    return await roomRepository.getAllRooms();
};

const getRoomById = async (id) => {
    const room = await roomRepository.getRoomById(id);
    if (!room) {
        throw new Error('Ruangan tidak ditemukan!');
    }
    return room;
};

const updateRoom = async (id, roomData) => {
    await getRoomById(id); 
    return await roomRepository.updateRoom(id, roomData);
};

const deleteRoom = async (id) => {
    await getRoomById(id);
    return await roomRepository.deleteRoom(id);
};

module.exports = {
    createRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom
};