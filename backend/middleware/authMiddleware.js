const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
let token;

try {

if (
req.headers.authorization &&
req.headers.authorization.startsWith('Bearer')
) {

token = req.headers.authorization.split(' ')[1];

const decoded = jwt.verify(
token,
process.env.JWT_SECRET
);

req.user = await User
.findById(decoded.id)
.select('-password');

if (!req.user) {
return res.status(401).json({
message: "User not found"
});
}

return next();
}

res.status(401).json({
message: 'Not authorized, no token'
});

} catch (error) {

res.status(401).json({
message: 'Not authorized, token failed'
});

}
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'Admin') {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as an admin' });
  }
};

const vendor = (req, res, next) => {
  if (req.user && (req.user.role === 'Vendor' || req.user.role === 'Admin')) {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as a vendor' });
  }
};

module.exports = { protect, admin, vendor };