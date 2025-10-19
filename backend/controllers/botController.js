const botService = require('../services/botService');

/**
 * @desc    Trigger the bot to process a specific application
 * @route   POST /api/bot/run/:id
 * @access  Private/Admin
 */
exports.triggerBot = async (req, res) => {
  try {
    const { id: applicationId } = req.params;
    const updatedApplication = await botService.runBotOnApplication(applicationId);
    res.json({
      message: 'Bot has processed the application.',
      application: updatedApplication,
    });
  } catch (error) {
    // The service layer will throw specific errors
    if (error.message === 'Application not found' || error.message === 'Bot can only be run on Technical applications.') {
      return res.status(400).json({ message: error.message });
    }
    console.error('Error in Bot Controller:', error);
    res.status(500).json({ message: 'Server error while running bot.' });
  }
};
