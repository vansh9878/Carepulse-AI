const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// Get all appointments
router.get('/', async (req, res) => {
    try {
        // Populate patient and doctor details
        const appointments = await Appointment.find().populate('patientId').populate('doctorId');
        res.json(appointments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add an appointment
router.post('/', async (req, res) => {
    try {
        const appointment = new Appointment(req.body);
        const newAppointment = await appointment.save();
        res.status(201).json(newAppointment);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
