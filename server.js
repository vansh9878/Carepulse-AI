require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

// Routes
const authRoutes = require('./routes/auth');
const patientRoutes = require('./routes/patients');
const doctorRoutes = require('./routes/doctors');
const appointmentRoutes = require('./routes/appointments');
const smsRoutes = require('./routes/sms');
const startSmsScheduler = require('./scheduler/smsScheduler');

// Middleware
const { protect, authorize } = require('./middleware/authMiddleware');

const app = express();
const PORT = process.env.PORT || 5000;

// Express config
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve HTML files directly

// Connect Database
connectDB();

// Start SMS Scheduler
startSmsScheduler();

// Core API Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/sms', smsRoutes);

// Protected API Endpoint Examples (Only certain roles can access)
app.get('/api/admin-data', protect, authorize('admin'), (req, res) => {
    res.json({ message: 'Welcome Admin: This data is securely protected!' });
});
app.get('/api/doctor-data', protect, authorize('doctor'), (req, res) => {
    res.json({ message: 'Welcome Doctor: This data is securely protected!' });
});
app.get('/api/patient-data', protect, authorize('patient'), (req, res) => {
    res.json({ message: 'Welcome Patient: This data is securely protected!' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
