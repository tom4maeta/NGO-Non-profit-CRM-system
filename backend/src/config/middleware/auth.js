// middleware/auth.js
const jwt = require('jsonwebtoken');

const BEARER_PREFIX = 'Bearer ';

/**
 * Authenticate the user by verifying the JWT token
 * and attaching the decoded payload to req.user.
 */
const authenticate = (req, res, next) => {
  const authHeader = req.header('Authorization');

  if (!authHeader) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  // Extract token – supports both "Bearer <token>" and bare token
  const token = authHeader.startsWith(BEARER_PREFIX)
    ? authHeader.slice(BEARER_PREFIX.length)
    : authHeader;

  if (!token) {
    return res.status(401).json({ error: 'Access denied. Malformed token.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;   // { id, email, role }
    next();
  } catch (err) {
    const message = err.name === 'TokenExpiredError'
      ? 'Token expired. Please login again.'
      : 'Invalid token.';
    return res.status(401).json({ error: message });
  }
};

/**
 * Role-based authorization middleware.
 * Pass allowed roles as strings.
 * Example: authorize('admin'), authorize('admin', 'manager')
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions.' });
    }
    next();
  };
};

// Export with both primary and alias names
module.exports = {
  authenticate,
  authorize,
  auth: authenticate,   // alias for backward compatibility
};