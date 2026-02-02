const express = require('express');
const router = express.Router();
const { bookAppointment, getAppointments, updateStatus, addPrescription } = require('../controllers/appointmentController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

router.use(authenticateToken);

// Booking: Patient only
router.post('/book', authorizeRoles('patient'), bookAppointment);

// View: Patient and Doctor
router.get('/', authorizeRoles('patient', 'doctor', 'admin'), getAppointments);

// Update Status: All (with logic inside controller or specific routes)
// Simplification: Allow logged in users to hit it, controller handles logic or trust roles
router.put('/:id/status', updateStatus);

// Prescription: Doctor only
router.post('/prescription', authorizeRoles('doctor'), addPrescription);

module.exports = router;
