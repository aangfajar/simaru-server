const cron = require('node-cron');
const Reservation = require('../models/reservationModel');

const initScheduledJobs = () => {
  // Jalankan tugas setiap menit
  // Tanda bintang 5 kali (* * * * *) artinya: Setiap menit
  cron.schedule('* * * * *', async () => {
    try {
        const now = new Date();

        // Cari reservasi yang:
        // 1. Statusnya masih 'approved'
        // 2. Waktu selesainya (end_time) LEBIH KECIL dari waktu sekarang (artinya sudah lewat)
        const result = await Reservation.updateMany(
            {
            status: 'approved',
            end_time: { $lt: now } // $lt = Less Than
            },
            {
            $set: { status: 'completed' }
            }
        );

        // Log cuma kalau ada yang diupdate biar terminal gak berisik
        if (result.modifiedCount > 0) {
            console.log(`🤖 CRON JOB: Berhasil mengubah ${result.modifiedCount} reservasi menjadi 'completed'.`);
        }

        } catch (error) {
        console.error('❌ CRON JOB ERROR:', error.message);
        }
    });
};

module.exports = initScheduledJobs;