const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  applicantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to the User model
    required: true,
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    trim: true,
  },
  type: {
    type: String,
    enum: ['Technical', 'Non-technical'], // Application type
    required: true,
  },
  status: {
    type: String,
    enum: ['Submitted', 'In-progress', 'Rejected', 'Approved'],
    default: 'Submitted',
  },
  history: [
    {
      timestamp: {
        type: Date,
        default: Date.now,
      },
      updatedBy: {
        type: String,
        enum: ['Applicant', 'Admin', 'Bot'],
      },
      comment: {
        type: String,
        trim: true,
      },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Application = mongoose.model('Application', applicationSchema);

module.exports = Application;
