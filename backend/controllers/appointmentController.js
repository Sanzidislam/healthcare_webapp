const { Appointment, Prescription, User, Doctor, Patient } = require('../models');

// Book Appointment (Patient)
const bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, time } = req.body;

        // Check if slot is available (Basic check)
        const existing = await Appointment.findOne({
            where: { doctorId, date, time, status: ['pending', 'confirmed'] }
        });
        if (existing) {
            return res.status(400).json({ message: 'Slot already booked' });
        }

        const patient = await Patient.findOne({ where: { userId: req.user.id } });
        if (!patient) return res.status(404).json({ message: 'Patient profile not found' });

        const appointment = await Appointment.create({
            patientId: patient.id,
            doctorId,
            date,
            time,
            status: 'pending'
        });

        res.status(201).json({ message: 'Appointment booked successfully', appointment });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get Appointments (Patient: Own, Doctor: Own)
const getAppointments = async (req, res) => {
    try {
        let whereClause = {};

        if (req.user.role === 'patient') {
            const patient = await Patient.findOne({ where: { userId: req.user.id } });
            if (!patient) return res.status(404).json({ message: 'Patient not found' });
            whereClause.patientId = patient.id;
        } else if (req.user.role === 'doctor') {
            const doctor = await Doctor.findOne({ where: { userId: req.user.id } });
            if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
            whereClause.doctorId = doctor.id;
        } // Admin logic could be added here if needed

        const appointments = await Appointment.findAll({
            where: whereClause,
            include: [
                { model: Patient, as: 'patient', include: [{ model: User, as: 'user', attributes: ['name'] }] },
                { model: Doctor, as: 'doctor', include: [{ model: User, as: 'user', attributes: ['name'] }] },
                { model: Prescription, as: 'prescription' }
            ]
        });

        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Update Status (Doctor: Confirm/Complete, Patient: Cancel)
const updateStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const appointment = await Appointment.findByPk(id);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

        // Authorization check (Basic)
        // In real app, check if appointment belongs to user

        appointment.status = status;
        await appointment.save();

        res.json({ message: 'Appointment status updated', appointment });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Add Prescription (Doctor)
const addPrescription = async (req, res) => {
    try {
        const { appointmentId, medicines, diagnosis, notes } = req.body;

        // Verify doctor owns the appointment
        const doctor = await Doctor.findOne({ where: { userId: req.user.id } });
        const appointment = await Appointment.findByPk(appointmentId);

        if (!appointment || appointment.doctorId !== doctor.id) {
            return res.status(403).json({ message: 'Not authorized for this appointment' });
        }

        const prescription = await Prescription.create({
            appointmentId,
            medicines, // Array of objects or strings
            diagnosis,
            notes
        });

        // Auto-complete appointment?
        appointment.status = 'completed';
        await appointment.save();

        res.status(201).json({ message: 'Prescription added', prescription });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { bookAppointment, getAppointments, updateStatus, addPrescription };
