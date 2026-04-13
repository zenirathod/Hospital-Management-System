// Seed script to add sample doctors
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Doctor = require('../models/Doctor');

dotenv.config();

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing doctors
    await Doctor.deleteMany();
    console.log('Doctors deleted');

    // Sample doctors
    const doctors = [
      { name: 'Dr. John Smith', specialization: 'Cardiologist', experience: 15 },
      { name: 'Dr. Sarah Johnson', specialization: 'Neurologist', experience: 10 },
      { name: 'Dr. Michael Brown', specialization: 'Orthopedic Surgeon', experience: 12 },
      { name: 'Dr. Emily Davis', specialization: 'Pediatrician', experience: 8 },
      { name: 'Dr. David Wilson', specialization: 'Dermatologist', experience: 7 }
    ];

    await Doctor.insertMany(doctors);
    console.log('Sample doctors added successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

seedDoctors();