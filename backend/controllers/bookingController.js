const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');
const Driver = require('../models/Driver');
const Log = require('../models/Log');
const { validateBookingRules } = require('../utils/complianceEngine');

const createBooking = async (req, res) => {
  try {
    const { vehicleId, tripType, driverOption, estimatedCost } = req.body;

    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
    if (vehicle.status !== 'Approved') return res.status(400).json({ message: 'Vehicle is not approved for bookings yet.' });
    if (!vehicle.isAvailable) return res.status(400).json({ message: 'Vehicle is currently unavailable.' });

    // Step 1: Compliance Check (White vs Yellow)
    const compliance = await validateBookingRules(vehicle, tripType, driverOption);
    if (!compliance.valid) {
      return res.status(400).json({ message: compliance.error });
    }

    // Step 2: Wallet Check
    const wallet = await Wallet.findOne({ userId: req.user._id });
    if (!wallet || wallet.balance < estimatedCost) {
      return res.status(400).json({ message: 'Insufficient wallet balance' });
    }

    // Assign driver if requested (Simplified logic: grab first available)
    let driverId = null;
    if (driverOption) {
      const availableDriver = await Driver.findOne({ isAvailable: true, status: 'Approved' });
      if (!availableDriver) {
        return res.status(400).json({ message: 'No available drivers at the moment' });
      }
      driverId = availableDriver._id;
    }

    // Deduct Balance
    wallet.balance -= estimatedCost;
    await wallet.save();

    const booking = await Booking.create({
      userId: req.user._id,
      vehicleId,
      driverId,
      tripType,
      driverOption,
      totalCost: estimatedCost,
      status: 'Pending'
    });

    await Transaction.create({
      walletId: wallet._id,
      amount: estimatedCost,
      type: 'DEBIT',
      description: `Payment for booking ${booking._id}`
    });
    
    if (driverId) {
      await Driver.findByIdAndUpdate(driverId, { isAvailable: false, currentBookingId: booking._id });
    }
    
    vehicle.isAvailable = false;
    await vehicle.save();

    await Log.create({
      type: 'BOOKING',
      message: `New booking created: ${booking._id} by User ${req.user._id}`,
      relatedId: booking._id
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).populate('vehicleId');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate('userId', 'name email')
      .populate('vehicleId')
      .populate('driverId');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getAllBookings };
