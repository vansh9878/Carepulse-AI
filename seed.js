require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/database');

// Models
const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

const seedDatabase = async () => {
    try {
        await connectDB();

        // Clear existing data
        await Patient.deleteMany();
        await Doctor.deleteMany();
        await Appointment.deleteMany();

        console.log('Database cleared...');

        // Sample Patients
        const patients = await Patient.insertMany([
            {
                fullName: 'Alice Johnson',
                age: 28,
                gender: 'Female',
                phoneNumber: '123-456-7890',
                email: 'alice@example.com',
                address: '123 Main St, New York',
                medicalHistory: 'Asthma'
            },
            {
                fullName: 'Bob Smith',
                age: 45,
                gender: 'Male',
                phoneNumber: '987-654-3210',
                email: 'bob@example.com',
                address: '456 Elk St, Los Angeles',
                medicalHistory: 'None'
            }
        ]);

        // Sample Doctors
        const doctors = await Doctor.insertMany([
            {
                fullName: 'Dr. Gregory House',
                specialization: 'Diagnostic Medicine',
                experience: '20 years',
                phoneNumber: '555-0101',
                email: 'house@hospital.com',
                availability: 'Mon-Fri 9AM-5PM'
            },
            {
                fullName: 'Dr. John Watson',
                specialization: 'General Practice',
                experience: '15 years',
                phoneNumber: '555-0202',
                email: 'watson@hospital.com',
                availability: 'Mon-Thu 10AM-6PM'
            }
        ]);

        console.log('Successfully seeded patients and doctors data!');
        process.exit();
    } catch (error) {
        console.error('Error with data seeding: ', error);
        process.exit(1);
    }
};

seedDatabase();
