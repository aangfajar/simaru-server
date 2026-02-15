const User = require('../models/userModel');

const createUser = async (userData) => {
    const user = new User(userData);
    return await user.save();
};

const findUserByEmail = async (email) => {
    return await User.findOne({ email });
};

const findUserByUsername = async (username) => {
    return await User.findOne({ username });
};

const findUserByIdentifier = async (identifier) => {
    return await User.findOne({
        $or: [
            { email: identifier },
            { username: identifier }
        ]
    });
};

module.exports = {
    createUser,
    findUserByEmail,
    findUserByUsername,
    findUserByIdentifier,
};