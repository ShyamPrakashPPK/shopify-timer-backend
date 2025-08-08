const Timer = require('../models/Timer');
const { successResponse, errorResponse } = require('../helpers/responseHelper');

// Create Timer
exports.createTimer = async (req, res) => {
  try {
    const timerData = req.body;
    timerData.createdAt = new Date();
    timerData.updatedAt = new Date();
    
    const timer = new Timer(timerData);
    const savedTimer = await timer.save();
    return successResponse(res, savedTimer, 'Timer created successfully');
  } catch (err) {
    return errorResponse(res, err);
  }
};

// Get All Timers (by storeId)
exports.getTimers = async (req, res) => {
  try {
    const { storeId } = req.query;
    if (!storeId) throw new Error('storeId required');
    const timers = await Timer.find({ storeId }).sort({ createdAt: -1 });
    return successResponse(res, timers);
  } catch (err) {
    return errorResponse(res, err);
  }
};

// Update Timer
exports.updateTimer = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    updates.updatedAt = new Date();
    const timer = await Timer.findByIdAndUpdate(id, updates, { new: true });
    if (!timer) throw new Error('Timer not found');
    return successResponse(res, timer, 'Timer updated');
  } catch (err) {
    return errorResponse(res, err);
  }
};

// Delete Timer
exports.deleteTimer = async (req, res) => {
  try {
    const { id } = req.params;
    const timer = await Timer.findByIdAndDelete(id);
    if (!timer) throw new Error('Timer not found');
    return successResponse(res, timer, 'Timer deleted');
  } catch (err) {
    return errorResponse(res, err);
  }
};
