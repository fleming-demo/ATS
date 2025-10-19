const cron = require('node-cron');
const { runBotOnAllEligible } = require('./services/botService');

// Schedule the bot to run every minute
// This is for demonstration. In production, you might run it once an hour ('0 * * * *')
// or once a day ('0 0 * * *').
cron.schedule('* * * * *', () => {
  console.log('---------------------');
  console.log('Running the scheduled bot job...');
  runBotOnAllEligible();
  console.log('Scheduled bot job finished.');
  console.log('---------------------');
});

console.log('Cron job scheduler has been initialized.');
