const Log = require('../models/Log');

const validateBookingRules = async (vehicle, tripType, driverOption) => {
  // White Plate Vehicles (Private)
  // Allowed: Self drive rental, Local city leasing
  // Not Allowed: Driver service, Outstation trips
  // Rules: Driver option disabled, Only LOCAL/CITY trips allowed
  
  if (vehicle.vehicleType === 'WHITE') {
    if (driverOption === true) {
      // Log violation
      await Log.create({
        type: 'VIOLATION',
        message: `Attempt to book white plate vehicle ${vehicle._id} with a driver.`,
        severity: 'WARNING'
      });
      return { valid: false, error: 'White plate vehicles cannot be booked with a driver. Self-drive only.' };
    }
    
    if (tripType === 'OUTSTATION') {
      await Log.create({
        type: 'VIOLATION',
        message: `Attempt to book white plate vehicle ${vehicle._id} for outstation trip.`,
        severity: 'WARNING'
      });
      return { valid: false, error: 'White plate vehicles are restricted to LOCAL or CITY trips only.' };
    }
  }

  // Yellow Plate Vehicles (Commercial)
  // Allowed: Driver bookings, Local trips, Outstation trips, Commercial trips
  // (Basically everything is valid)
  
  return { valid: true };
};

module.exports = {
  validateBookingRules
};
