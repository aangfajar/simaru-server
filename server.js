require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/database');
const initScheduledJobs = require('./src/utils/cronJobs')

const PORT = process.env.PORT || 5000;

// Konek Database dulu, baru nyalakan server
connectDB().then(() => {

    initScheduledJobs(); 
    console.log('⏰ Scheduled Jobs (Cron) is running...');

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});