const express = require('express');
const router = express.Router();
const { registerDriverRole, toggleAvailability, getDriverStatus } = require('../controllers/driverController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, registerDriverRole)
  .get(protect, getDriverStatus);

router.route('/availability')
  .put(protect, toggleAvailability);

module.exports = router;
