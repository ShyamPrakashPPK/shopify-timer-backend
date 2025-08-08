const express = require('express');
const router = express.Router();
const timerController = require('../controllers/timerController');

router.post('/', timerController.createTimer);           // Create
router.get('/', timerController.getTimers);              // Read (storeId in query)
router.put('/:id', timerController.updateTimer);         // Update
router.delete('/:id', timerController.deleteTimer);      // Delete

module.exports = router;
