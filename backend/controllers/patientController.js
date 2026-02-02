const { User, Patient, Appointment, Doctor } = require('../models');

const getProfile = async (req, res) => {
    try {
        const patient = await Patient.findOne({
            where: { userId: req.user.id },
            include: [{ model: User, as: 'user', attributes: ['name', 'email', 'phone', 'role'] }]
        });

        if (!patient) {
            return res.status(404).json({ message: 'Patient profile not found' });
        }
        res.json(patient);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const updateProfile = async (req, res) => {
    try {
        const {
            dateOfBirth,
            bloodGroup,
            gender,
            address,
            occupation,
            emergencyPhone,
            height,
            weight,
            allergies,
            currentMedications,
            familyHistory,
            pastMedicalHistory,
            name,
            phone
        } = req.body;

        const patient = await Patient.findOne({ where: { userId: req.user.id } });
        if (!patient) {
            return res.status(404).json({ message: 'Patient profile not found' });
        }

        // Update Patient details
        await patient.update({
            dateOfBirth,
            bloodGroup,
            gender,
            address,
            occupation,
            emergencyPhone,
            height,
            weight,
            allergies,
            currentMedications,
            familyHistory,
            pastMedicalHistory
        });

        // Update User details (common fields)
        if (name || phone) {
            await User.update({ name, phone }, { where: { id: req.user.id } });
        }

        res.json({ message: 'Profile updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getProfile, updateProfile };
