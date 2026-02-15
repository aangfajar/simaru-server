const Room = require('../models/roomModel');

const createRoom = async (roomData) => {
    const room = new Room(roomData);
    return await room.save();
};

const getAllRooms = async () => {
    return await Room.find();
};

const getRoomById = async (id) => {
    return await Room.findById(id);
};

const updateRoom = async (id, roomData) => {
    return await Room.findByIdAndUpdate(id, roomData, { new: true });
};

const deleteRoom = async (id) => {
    return await Room.findByIdAndDelete(id);
};

const findRoomByName = async (room_name) => {
    return await Room.findOne({ room_name });
};

module.exports = {
    createRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom,
    findRoomByName
};