const express = require('express');
const router = express.Router();
const SmsRecord = require('../models/SmsRecord');
const { sendSMS } = require('../services/smsService');

// Create medication reminder
router.post('/medication', async (req, res) => {
    try {
        const { userId, phoneNumber, message, date, time } = req.body;
        
        const newRecord = new SmsRecord({
            userId,
            phoneNumber,
            message,
            reminderType: 'Medication',
            date,
            time,
            status: 'Pending'
        });
        
        await newRecord.save();
        res.status(201).json({ message: 'Medication reminder created successfully', record: newRecord });
    } catch (error) {
        res.status(500).json({ message: 'Error creating medication reminder', error: error.message });
    }
});

// Create appointment reminder
router.post('/appointment', async (req, res) => {
    try {
        const { userId, phoneNumber, message, date, time } = req.body;
        
        const newRecord = new SmsRecord({
            userId,
            phoneNumber,
            message,
            reminderType: 'Appointment',
            date,
            time,
            status: 'Pending'
        });
        
        await newRecord.save();
        res.status(201).json({ message: 'Appointment reminder created successfully', record: newRecord });
    } catch (error) {
        res.status(500).json({ message: 'Error creating appointment reminder', error: error.message });
    }
});

// Create emergency alert (Sends immediately)
router.post('/emergency', async (req, res) => {
    try {
        const { userId, phoneNumber, message } = req.body;
        
        // Immediate send
        const sendResult = await sendSMS(phoneNumber, message);
        
        const currentDate = new Date();
        const dateStr = currentDate.toISOString().split('T')[0];
        const timeStr = `${currentDate.getHours().toString().padStart(2, '0')}:${currentDate.getMinutes().toString().padStart(2, '0')}`;
        
        const newRecord = new SmsRecord({
            userId,
            phoneNumber,
            message,
            reminderType: 'Emergency',
            date: dateStr,
            time: timeStr,
            status: sendResult.success ? 'Sent' : 'Failed',
            errorDetails: sendResult.success ? undefined : sendResult.error
        });
        
        await newRecord.save();
        
        if (sendResult.success) {
            res.status(201).json({ message: 'Emergency alert sent successfully', record: newRecord });
        } else {
            res.status(500).json({ message: 'Failed to send emergency alert', error: sendResult.error, record: newRecord });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error processing emergency alert', error: error.message });
    }
});

// Send custom SMS (Sends immediately)
router.post('/custom', async (req, res) => {
    try {
        const { userId, phoneNumber, message, date, time } = req.body;
        
        const sendResult = await sendSMS(phoneNumber, message);
        
        const currentDate = new Date();
        const dateStr = date || currentDate.toISOString().split('T')[0];
        const timeStr = time || `${currentDate.getHours().toString().padStart(2, '0')}:${currentDate.getMinutes().toString().padStart(2, '0')}`;
        
        const newRecord = new SmsRecord({
            userId,
            phoneNumber,
            message,
            reminderType: 'Custom',
            date: dateStr,
            time: timeStr,
            status: sendResult.success ? 'Sent' : 'Failed',
            errorDetails: sendResult.success ? undefined : sendResult.error
        });
        
        await newRecord.save();
        
        if (sendResult.success) {
            res.status(201).json({ message: 'Custom SMS sent successfully', record: newRecord });
        } else {
            res.status(500).json({ message: 'Failed to send custom SMS', error: sendResult.error, record: newRecord });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error processing custom SMS', error: error.message });
    }
});

// Create a health check reminder
router.post('/health-check', async (req, res) => {
    try {
        const { userId, phoneNumber, message, date, time } = req.body;
        
        const newRecord = new SmsRecord({
            userId,
            phoneNumber,
            message,
            reminderType: 'Health Check',
            date,
            time,
            status: 'Pending'
        });
        
        await newRecord.save();
        res.status(201).json({ message: 'Health check reminder created successfully', record: newRecord });
    } catch (error) {
        res.status(500).json({ message: 'Error creating health check reminder', error: error.message });
    }
});


// Get SMS history
router.get('/history', async (req, res) => {
    try {
        const records = await SmsRecord.find().sort({ createdAt: -1 });
        res.json(records);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching SMS history', error: error.message });
    }
});

module.exports = router;
