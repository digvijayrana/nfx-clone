const jwt = require('jsonwebtoken');
const { decryptEmail } = require('../utils/emailCrypto');

/**
 * verifyToken_v1
 * - Accepts token from `Authorization: Bearer <token>` header OR from `req.cookies.accessToken`.
 * - Verifies JWT, decrypts email claim if present, and attaches `req.user = { id, email, rawEmail?, ... }`.
 */
const verifyToken = (req, res, next) => {
    // try header first
    let token = null;
    const authHeader = req.headers?.authorization || req.headers?.Authorization;
    if (authHeader && typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
        token = authHeader.slice(7).trim();
    }

    // fallback to cookie named 'accessToken'
    if (!token && req.cookies && req.cookies.accessToken) {
        token = req.cookies.accessToken;
    }

    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');
        // If email was encrypted before signing, try to decrypt it for convenience
        const result = { ...decoded };
        if (decoded.email) {
            try {
                const raw = decryptEmail(decoded.email);
                result.email = raw;
                result._encryptedEmail = decoded.email; // keep encrypted copy if needed
            } catch (e) {
                // If decryption fails, keep the original value
                result._encryptedEmail = decoded.email;
            }
        }

        req.user = result;
        return next();
    } catch (error) {
        return res.status(401).json({ message: 'Token is not valid', error: error.message });
    }
};

module.exports = verifyToken;