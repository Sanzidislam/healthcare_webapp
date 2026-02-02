const { User, Doctor, Patient, Appointment } = require('../models');

const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'name', 'email', 'role', 'isVerified', 'createdAt']
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const verifyDoctor = async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await User.findByPk(userId);

        if (!user || user.role !== 'doctor') {
            return res.status(404).json({ message: 'Doctor not found' });
        }

        user.isVerified = true;
        await user.save();

        res.json({ message: 'Doctor verified successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const getStats = async (req, res) => {
    try {
        const patientCount = await Patient.count();
        const doctorCount = await Doctor.count();
        const appointmentCount = await Appointment.count();

        res.json({
            patients: patientCount,
            doctors: doctorCount,
            appointments: appointmentCount
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getAllUsers, verifyDoctor, getStats };
