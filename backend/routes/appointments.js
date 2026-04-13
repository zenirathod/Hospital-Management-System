// Appointment routes with authentication and role protection
const express = require('express');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const {
  bookAppointment,
  getPatientAppointments,
  getDoctorAppointments,
  updateAppointmentStatus
} = require('../controllers/appointmentController');

const router = express.Router();

// Book appointment (Patient only)
router.post('/book', auth, role(['patient']), bookAppointment);

// Get patient appointments (Patient only)
router.get('/my-appointments', auth, role(['patient']), getPatientAppointments);

// Get doctor appointments (Doctor only)
router.get('/doctor-appointments', auth, role(['doctor']), getDoctorAppointments);

// Update appointment status (Doctor only)
router.patch('/:id/status', auth, role(['doctor']), updateAppointmentStatus);

module.exports = router;