const cron = require('node-cron');
const SmsRecord = require('../models/SmsRecord');
const { sendSMS } = require('../services/smsService');

const startScheduler = () => {
    // Run every minute
    cron.schedule('* * * * *', async () => {
        try {
            const now = new Date();
            // Get local date and time. For a production app you may want to manage timezones
            const currentDateStr = now.toISOString().split('T')[0];
            const currentHour = now.getHours().toString().padStart(2, '0');
            const currentMinute = now.getMinutes().toString().padStart(2, '0');
            const currentTimeStr = `${currentHour}:${currentMinute}`;

            // Find all pending records that should be sent at this minute
            const pendingRecords = await SmsRecord.find({
                status: 'Pending',
                date: currentDateStr,
                time: currentTimeStr
            });

            if (pendingRecords.length > 0) {
                console.log(`[Scheduler] Found ${pendingRecords.length} pending message(s) for ${currentTimeStr}.`);
            }

            // Iterate over all pending records and send the SMS
            for (const record of pendingRecords) {
                console.log(`[Scheduler] Sending message to ${record.phoneNumber}...`);
                
                const result = await sendSMS(record.phoneNumber, record.message);
                
                if (result.success) {
                    record.status = 'Sent';
                } else {
                    record.status = 'Failed';
                    record.errorDetails = result.error;
                }
                
                await record.save();
            }
        } catch (error) {
            console.error('[Scheduler] Error running SMS scheduler:', error);
        }
    });
};

module.exports = startScheduler;
