const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const { protect, admin } = require('../middleware/authMiddleware');

// IMPORTANT: Routes are matched in the order they are defined.
// A route like /my-applications must be defined BEFORE /:id
// or Express will think "my-applications" is an ID.

// @route   GET api/applications/my-applications
// @desc    Get all applications for the current user
// @access  Private
router.get('/my-applications', protect, applicationController.getMyApplications);

// @route   POST api/applications
// @desc    Create a new application
// @access  Private
router.post('/', protect, applicationController.createApplication);

// @route   GET api/applications
// @desc    Get all applications (for admins)
// @access  Private/Admin
router.get('/', protect, admin, applicationController.getAllApplications);

// @route   GET api/applications/:id
// @desc    Get a single application by ID
// @access  Private
router.get('/:id', protect, applicationController.getApplicationById);

// @route   PUT api/applications/:id
// @desc    Update application status or details
// @access  Private/Admin
router.put('/:id', protect, admin, applicationController.updateApplication);

// @route   DELETE api/applications/:id
// @desc    Delete an application
// @access  Private/Admin
router.delete('/:id', protect, admin, applicationController.deleteApplication);

// @route   POST api/applications/:id/history
// @desc    Add a comment/history event to an application
// @access  Private
router.post('/:id/history', protect, applicationController.addHistoryEvent);

module.exports = router;
