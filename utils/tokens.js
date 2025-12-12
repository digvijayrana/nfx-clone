const jwt = require('jsonwebtoken');

const ACCESS_EXPIRES = process.env.ACCESS_EXPIRES || '1h';

function signAccessToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET || 'your_jwt_secret', { expiresIn: ACCESS_EXPIRES });
}

function verifyAccessToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');
}

module.exports = { signAccessToken, verifyAccessToken };
