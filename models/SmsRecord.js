const mongoose = require('mongoose');

const smsRecordSchema = new mongoose.Schema({
    userId: {
        type: String, // Can be a user/patient ID or basic name for simplicity
        required: true
    },
    phoneNumber: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    reminderType: {
        type: String,
        enum: ['Medication', 'Appointment', 'Emergency', 'Health Check', 'Custom'],
        required: true
    },
    date: {
        type: String, // YYYY-MM-DD
        required: true
    },
    time: {
        type: String, // HH:MM (24-hour format)
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Sent', 'Failed'],
        default: 'Pending'
    },
    errorDetails: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('SmsRecord', smsRecordSchema);
