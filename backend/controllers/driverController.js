const Driver = require('../models/Driver');

const registerDriverRole = async (req, res) => {
  try {
    const { licenseUrl } = req.body;
    
    const driverExists = await Driver.findOne({ userId: req.user._id });
    if (driverExists) {
      return res.status(400).json({ message: 'Driver profile already exists' });
    }

    const driver = await Driver.create({
      userId: req.user._id,
      licenseUrl,
      status: 'Pending'
    });

    res.status(201).json(driver);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const toggleAvailability = async (req, res) => {
  try {
    const driver = await Driver.findOne({ userId: req.user._id });
    if (!driver) return res.status(404).json({ message: 'Driver profile not found' });
    if (driver.status !== 'Approved') return res.status(400).json({ message: 'Driver profile is not approved yet' });

    driver.isAvailable = !driver.isAvailable;
    await driver.save();
    
    res.json({ isAvailable: driver.isAvailable });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDriverStatus = async (req, res) => {
  try {
    const driver = await Driver.findOne({ userId: req.user._id }).populate('currentBookingId');
    if (!driver) return res.status(404).json({ message: 'Driver profile not found' });
    
    res.json(driver);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerDriverRole, toggleAvailability, getDriverStatus };
