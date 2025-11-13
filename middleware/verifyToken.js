import jwt from 'jsonwebtoken';
const SECRET = process.env.JWT_SECRET;

/**
 * Middleware to verify JWT token from Authorization header.
 * Token is sent as 'Bearer <token>' in the header.
 * On success, attaches decoded user info to req.user and calls next().
 * On failure, responds with 401 (no token) or 403 (invalid token).
 */
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  // Expect header format: 'Bearer <token>'
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
};

export default verifyToken;
