
const Application = require('../models/Application');

// Create a new application
exports.createApplication = async (req, res) => {
  const { role, type } = req.body;

  try {
    const application = await Application.create({
      applicantId: req.user.id, // Get the user ID from the token
      role,
      type,
      history: [
        {
          updatedBy: 'Applicant',
          comment: 'Application submitted successfully',
        },
      ],
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: 'Server error while creating application', error });
  }
};

// Get all applications (for admins)
exports.getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find().populate('applicantId', 'email role');
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching applications', error });
  }
};

// Get a single application by ID
exports.getApplicationById = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate(
      'applicantId',
      'email role'
    );

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Ensure that the applicant can only access their own application
    if (req.user.role === 'Applicant' && application.applicantId._id.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to view this application' });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching application', error });
  }
};

// Update application status or other details (for admins)
exports.updateApplication = async (req, res) => {
  const { status, comment } = req.body;

  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Update the status and add a history entry
    application.status = status || application.status;
    application.history.push({
      updatedBy: 'Admin',
      comment: comment || 'Status updated by admin',
    });

    await application.save();

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: 'Server error while updating application', error });
  }
};

// Add a history event/comment to an application
exports.addHistoryEvent = async (req, res) => {
  const { comment } = req.body;

  if (!comment) {
    return res.status(400).json({ message: 'Comment is required' });
  }

  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Ensure that the applicant can only comment on their own application
    if (req.user.role === 'Applicant' && application.applicantId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to comment on this application' });
    }

    application.history.push({
      updatedBy: req.user.role, // 'Applicant' or 'Admin'
      comment,
    });

    await application.save();
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: 'Server error while adding history event', error });
  }
};

// Get all applications for the currently logged-in user
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicantId: req.user.id });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching user applications', error });
  }
};

// Delete an application (for admins)
exports.deleteApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // In Mongoose 6+, you need to use deleteOne() or findByIdAndDelete()
    await Application.findByIdAndDelete(req.params.id);

    res.json({ message: 'Application removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error while deleting application', error });
  }
};
