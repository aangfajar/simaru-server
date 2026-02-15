const Reservation = require('../models/reservationModel');

const createReservation = async (data) => {
    const reservation = new Reservation(data);
    return await reservation.save();
};

const getAllReservations = async (filter = {}) => {
    return await Reservation.find(filter)
        .populate('user_id', 'username email')
        .populate('room_id', 'room_name location'); 
};

const getReservationById = async (id) => {
    return await Reservation.findById(id)
        .populate('user_id', 'username email')
        .populate('room_id', 'room_name location');
};

const updateReservationStatus = async (id, status, approvalData = {}) => {
    return await Reservation.findByIdAndUpdate(
        id,{
            status: status,
            approval_info: approvalData
        },
        { new: true }
    );
};

const checkRoomAvailability = async (roomId, startTime, endTime) => {
    const existingBooking = await Reservation.findOne({
        room_id: roomId,
        status: { $nin: ['rejected', 'cancelled'] },
        $and: [
            { start_time: { $lt: endTime } },
            { end_time: { $gt: startTime } }
        ]
    });
    return existingBooking;
};

module.exports = {
    createReservation,
    getAllReservations,
    getReservationById,
    updateReservationStatus,
    checkRoomAvailability
};