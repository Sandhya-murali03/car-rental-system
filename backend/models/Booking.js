const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'Driver' }, // Nullable if no driver
  tripType: { type: String, enum: ['LOCAL', 'CITY', 'OUTSTATION'], required: true },
  driverOption: { type: Boolean, default: false },
  status: { type: String, enum: ['Pending', 'Approved', 'Ongoing', 'Completed', 'Cancelled'], default: 'Pending' },
  totalCost: { type: Number },
  trackingEnabled: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
