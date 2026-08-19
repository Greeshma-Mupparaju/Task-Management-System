// JWT Token generation utility
const jwt = require('jsonwebtoken');

const generateToken = (userId, userEmail) => {
  return jwt.sign(
    { id: userId, email: userEmail },
    process.env.JWT_SECRET || 'supersecretjwtkey',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// Verify JWT token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'supersecretjwtkey');
  } catch (error) {
    return null;
  }
};

module.exports = {
  generateToken,
  verifyToken
};
