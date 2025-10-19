const Application = require('../models/Application');

/**
 * @desc    Get statistics for the admin dashboard
 * @route   GET /api/dashboard/admin
 * @access  Private/Admin
 */
exports.getAdminStats = async (req, res) => {
  try {
    const totalApplications = await Application.countDocuments();

    // Using aggregation to get counts for each status
    const statusCounts = await Application.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Using aggregation to get counts for each application type
    const typeCounts = await Application.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } },
    ]);

    // Format the results into a more friendly object
    const stats = {
      totalApplications,
      statusBreakdown: statusCounts.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
      typeBreakdown: typeCounts.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
    };

    res.json(stats);
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc    Get statistics for the applicant dashboard
 * @route   GET /api/dashboard/applicant
 * @access  Private
 */
exports.getApplicantStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const totalUserApplications = await Application.countDocuments({ user: userId });

    const userStatusCounts = await Application.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const stats = {
      totalApplications: totalUserApplications,
      statusBreakdown: userStatusCounts.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
    };

    res.json(stats);

  } catch (error) {
    console.error('Error fetching applicant stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
