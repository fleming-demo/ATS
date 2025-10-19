const Application = require('../models/Application');

/**
 * Simulates a bot processing a single application.
 * @param {string} applicationId - The ID of the application to process.
 * @returns {Promise<object|null>} The updated application or null if no action was taken.
 */
const runBotOnApplication = async (applicationId) => {
  try {
    const application = await Application.findById(applicationId);

    if (!application) {
      throw new Error('Application not found');
    }

    if (application.type !== 'Technical') {
      throw new Error('Bot can only be run on Technical applications.');
    }

    // --- Bot's Fake Workflow ---
    if (application.status === 'Submitted') {
      application.status = 'In-progress';
      application.history.push({
        updatedBy: 'Bot',
        comment: 'Application has been picked up by the automated review system.',
      });
    } else if (application.status === 'In-progress') {
      application.status = 'Approved';
      application.history.push({
        updatedBy: 'Bot',
        comment: 'Congratulations! Your technical profile has passed the automated screening.',
      });
    } else {
      // If status is already Approved or Rejected, do nothing.
      return null;
    }

    const updatedApplication = await application.save();
    return updatedApplication;

  } catch (error) {
    console.error('Error in Bot Service (single run):', error.message);
    throw error;
  }
};

/**
 * Finds and processes all eligible technical applications for the cron job.
 */
const runBotOnAllEligible = async () => {
  console.log('Cron Job: Searching for eligible technical applications...');
  try {
    const eligibleApps = await Application.find({
      type: 'Technical',
      status: { $in: ['Submitted', 'In-progress'] },
    });

    if (eligibleApps.length === 0) {
      console.log('Cron Job: No applications to process.');
      return;
    }

    console.log(`Cron Job: Found ${eligibleApps.length} applications to process.`);

    // Using a for...of loop to process applications one by one
    // This is safer than Promise.all if there are many applications
    for (const app of eligibleApps) {
      if (app.status === 'Submitted') {
        app.status = 'In-progress';
        app.history.push({
          updatedBy: 'Bot',
          comment: '[AUTO] Application moved to In-progress by bot.',
        });
      } else if (app.status === 'In-progress') {
        app.status = 'Approved';
        app.history.push({
          updatedBy: 'Bot',
          comment: '[AUTO] Application approved by bot after automated screening.',
        });
      }
      await app.save();
    }

    console.log(`Cron Job: Successfully processed ${eligibleApps.length} applications.`);

  } catch (error) {
    console.error('Cron Job Error: Failed during the processing of applications:', error);
  }
};

module.exports = { runBotOnApplication, runBotOnAllEligible };
