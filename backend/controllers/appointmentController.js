// Appointment controller - Book, view, update appointments
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

// Book appointment (Patient only)
const bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, time, problemDescription } = req.body;
    const patientId = req.user.id;

    // Check if doctor exists
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    // Check for existing appointment
    const existingAppointment = await Appointment.findOne({
      patientId,
      doctorId,
      date,
      time
    });

    if (existingAppointment) {
      return res.status(400).json({ message: 'Appointment already booked for this time' });
    }

    const appointment = await Appointment.create({
      patientId,
      doctorId,
      date,
      time,
      problemDescription
    });

    // Populate doctor info
    await appointment.populate('doctorId', 'name specialization');

    res.status(201).json(appointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get patient appointments (Patient only)
const getPatientAppointments = async (req, res) => {
  try {
    const patientId = req.user.id;
    const appointments = await Appointment.find({ patientId })
      .populate('doctorId', 'name specialization')
      .sort({ createdAt: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get doctor appointments (Doctor only)
const getDoctorAppointments = async (req, res) => {
  try {
    const doctorId = req.user.id; // Assuming doctor users are used as doctorId
    const appointments = await Appointment.find({ doctorId })
      .populate('patientId', 'name phone age')
      .sort({ date: 1, time: 1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update appointment status (Doctor only)
const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Only doctor can update their appointments
    if (appointment.doctorId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    appointment.status = status;
    await appointment.save();

    // Populate for response
    await appointment.populate('doctorId', 'name specialization');
    await appointment.populate('patientId', 'name phone');

    res.json(appointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  bookAppointment,
  getPatientAppointments,
  getDoctorAppointments,
  updateAppointmentStatus
};