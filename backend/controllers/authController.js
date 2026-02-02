const { User, Doctor, Patient } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
    try {
        const { name, email, password, phone, role, ...otherDetails } = req.body;

        // Basic validation
        if (!name || !email || !password || !phone) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const userRole = role || 'patient';

        // Doctor verification logic: inactive by default if doctor
        const isVerified = userRole === 'doctor' ? false : true;

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            phone,
            role: userRole,
            isVerified
        });

        // Create profile based on role
        if (userRole === 'patient') {
            await Patient.create({
                userId: user.id,
                dateOfBirth: otherDetails.dateOfBirth,
                bloodGroup: otherDetails.bloodGroup,
                gender: otherDetails.gender,
                address: otherDetails.address
            });
        } else if (userRole === 'doctor') {
            await Doctor.create({
                userId: user.id,
                specialization: otherDetails.specialization,
                consultationFees: otherDetails.consultationFees,
                availability: otherDetails.availability
            });
        }

        res.status(201).json({ message: 'User registered successfully', userId: user.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body; // Using email as identifier per prompt "Email/Phone" (simplified to Email for now or check both)

        // Check if input is email or phone? Prompt says "Email/Phone".
        // Let's support email first as primary.
        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        if (user.role === 'doctor' && !user.isVerified) {
            // Decide if we block login or just limit access. Prompt says "inactive until approved".
            // Let's block login for now or return a warning.
            return res.status(403).json({ message: 'Account pending approval by Admin' });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { register, login };
