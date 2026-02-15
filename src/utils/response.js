// src/utils/response.js

const response = (res, statusCode, status, message, data) => {
    const result = {
        status: status,
        message: message,
    };

    // Logika: Hanya tambahkan field 'data' jika statusnya TRUE
    if (status === true) {
        result.data = data;
    }

    res.status(statusCode).json(result);
};

module.exports = response;