const mongoose = require('mongoose');

const TimerSchema = new mongoose.Schema({
  storeId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  start: { type: Date, required: true },
  end: { type: Date, required: true },
  description: String,
  color: String,
  size: String,
  position: String,
  urgencyType: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Timer', TimerSchema);
