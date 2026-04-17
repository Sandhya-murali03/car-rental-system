const express = require('express');
const router = express.Router();
const { getVehicles, addVehicle, setVehicleStatus } = require('../controllers/vehicleController');
const { protect, admin, vendor } = require('../middleware/authMiddleware');

router.route('/')
  .get(getVehicles)
  .post(protect, vendor, addVehicle); // Vendors can add

router.route('/:id/status')
  .put(protect, admin, setVehicleStatus); // Only admin can approve

module.exports = router;
