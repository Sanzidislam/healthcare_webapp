const express = require('express');
const router = express.Router();
const { getAllUsers, verifyDoctor, getStats } = require('../controllers/adminController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

router.use(authenticateToken);
router.use(authorizeRoles('admin'));

router.get('/users', getAllUsers);
router.put('/verify-doctor', verifyDoctor);
router.get('/stats', getStats);

module.exports = router;
