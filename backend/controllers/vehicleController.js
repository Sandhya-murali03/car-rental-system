const Vehicle = require('../models/Vehicle');

const getVehicles = async (req, res) => {
  try {
    const filters = {};
    if (req.query.vehicleType) filters.vehicleType = req.query.vehicleType;
    if (req.query.isAvailable) filters.isAvailable = req.query.isAvailable === 'true';

    const vehicles = await Vehicle.find(filters).populate('vendorId', 'name');
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addVehicle = async (req, res) => {
  try {
    const { name, vehicleType, pricingPerKm, rcDocumentUrl } = req.body;
    
    const vehicle = await Vehicle.create({
      name,
      vendorId: req.user._id,
      vehicleType,
      pricingPerKm,
      rcDocumentUrl,
      status: 'Pending' // Requires Admin Approval
    });

    res.status(201).json(vehicle);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const setVehicleStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const vehicle = await Vehicle.findById(id);

    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
    
    vehicle.status = status;
    await vehicle.save();
    
    res.json(vehicle);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getVehicles, addVehicle, setVehicleStatus };
