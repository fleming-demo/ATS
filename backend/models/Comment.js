const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  applicationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application', // Reference to the Application model
    required: true,
  },
  author: {
    type: String,
    enum: ['Applicant', 'Admin', 'Bot'],
    required: true,
  },
  text: {
    type: String,
    required: true,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Comment = mongoose.model('Comment', commentSchema);

module.exports = Comment;
