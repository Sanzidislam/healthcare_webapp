const { User, Doctor, Appointment, Patient } = require('../models');

const getProfile = async (req, res) => {
    try {
        const doctor = await Doctor.findOne({
            where: { userId: req.user.id },
            include: [{ model: User, as: 'user', attributes: ['name', 'email', 'phone', 'role', 'isVerified'] }]
        });

        if (!doctor) {
            return res.status(404).json({ message: 'Doctor profile not found' });
        }
        res.json(doctor);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const updateProfile = async (req, res) => {
    try {
        const { specialization, consultationFees, availability, name, phone } = req.body;

        const doctor = await Doctor.findOne({ where: { userId: req.user.id } });
        if (!doctor) {
            return res.status(404).json({ message: 'Doctor profile not found' });
        }

        await doctor.update({ specialization, consultationFees, availability });

        if (name || phone) {
            await User.update({ name, phone }, { where: { id: req.user.id } });
        }

        res.json({ message: 'Profile updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const getPatients = async (req, res) => {
    try {
        // Determine the doctor's ID
        const doctor = await Doctor.findOne({ where: { userId: req.user.id } });
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

        // Find all appointments for this doctor to get unique patients
        // A more optimized query would just distinct select patientIds.
        // For MVP, Sequelize find all appointments with include patient is fine.

        const appointments = await Appointment.findAll({
            where: { doctorId: doctor.id },
            include: [
                {
                    model: Patient,
                    as: 'patient',
                    include: [{ model: User, as: 'user', attributes: ['name', 'email', 'phone'] }]
                }
            ]
        });

        // Extract unique patients from appointments
        const patientsMap = new Map();
        appointments.forEach(app => {
            if (app.patient) {
                patientsMap.set(app.patient.id, app.patient);
            }
        });

        const patients = Array.from(patientsMap.values());
        res.json(patients);

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
}

const getAllDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.findAll({
            include: [{ model: User, as: 'user', attributes: ['name', 'isVerified'] }]
        });
        // Filter only verified doctors
        const verifiedDoctors = doctors.filter(d => d.user.isVerified);
        res.json(verifiedDoctors);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getProfile, updateProfile, getPatients, getAllDoctors };
