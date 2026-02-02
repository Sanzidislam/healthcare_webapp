const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getPatients, getAllDoctors } = require('../controllers/doctorController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

// Public or Patient accessible - List all doctors for booking
router.get('/list', authenticateToken, getAllDoctors);

router.use(authenticateToken);
router.use(authorizeRoles('doctor'));

module.exports = router;
