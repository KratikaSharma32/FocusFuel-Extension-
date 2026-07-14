const mongoose = require('mongoose');

const timeLogSchema = new mongoose.Schema({
  site: {
    type: String,
    required: true
  },
  timeSpent: {
    type: Number, // in milliseconds
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('TimeLog', timeLogSchema);
