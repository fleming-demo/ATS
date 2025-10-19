const express = require('express');
const router = express.Router();
const { getAdminStats, getApplicantStats } = require('../controllers/dashboardController');
const { protect, admin } = require('../middleware/authMiddleware');

// @route   GET /api/dashboard/admin
// @desc    Get statistics for the admin dashboard
// @access  Private/Admin
router.get('/admin', protect, admin, getAdminStats);

// @route   GET /api/dashboard/applicant
// @desc    Get statistics for the applicant dashboard
// @access  Private
router.get('/applicant', protect, getApplicantStats);

module.exports = router;
