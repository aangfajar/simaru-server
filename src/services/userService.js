const userRepository = require('../repositories/userRepository');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerUser = async (userData) => {

    if (!userData.email.endsWith('@umg.ac.id')) {
        throw new Error('Email harus menggunakan format @umg.ac.id!');
    }

    const existingEmail = await userRepository.findUserByEmail(userData.email);
    if (existingEmail) {
        throw new Error('Email sudah digunakan!');
    }

    const existingUsername = await userRepository.findUserByUsername(userData.username);
    if (existingUsername) {
        throw new Error('Username sudah digunakan!');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);

    const newUser = await userRepository.createUser({
        ...userData,
        password: hashedPassword,
    });

    return newUser;
};

const loginUser = async (loginData) => {

    const user = await userRepository.findUserByIdentifier(loginData.identifier);

    if (!user) {
        throw new Error('User tidak ditemukan (Cek Email/Username)!');
    }

    const isMatch = await bcrypt.compare(loginData.password, user.password);

    if (!isMatch) {
        throw new Error('Password salah!');
    }

    const token = jwt.sign(
        { id: user._id, role: user.role }, 
        process.env.JWT_SECRET, 
        { expiresIn: process.env.JWT_EXPIRE }
    );

    return { user, token };
};

module.exports = {
    registerUser,
    loginUser,
};