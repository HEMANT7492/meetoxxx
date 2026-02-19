const jwt = require('jsonwebtoken');

/**
 * Authentication middleware to verify JWT tokens
 * Adds decoded user info to request.user
 */
const authMiddleware = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'No token provided. Use Authorization: Bearer token'
      });
    }

    const token = authHeader.substring(7); // Remove "Bearer " prefix

    // Verify token signature and expiration
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'meetoxx_secret_key_2025');

    // Attach user info to request
    req.user = decoded;
    next();

  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired'
      });
    }

    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    }

    res.status(401).json({
      success: false,
      message: 'Authentication failed: ' + error.message
    });
  }
};

module.exports = authMiddleware;
