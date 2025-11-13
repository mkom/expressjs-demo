import jwt from 'jsonwebtoken';
const SECRET = process.env.JWT_SECRET;

// hardcoded user.
const user = { email: 'user@example.com', password: 'password123' };

/**
 * Login controller
 * Assumes credentials are sent in the request body as JSON.
 * If credentials match the hardcoded user, returns a JWT valid for 1 hour.
 */

export function login(req, res) {
  const { email, password } = req.body;
  // Check credentials against hardcoded user
  if (email !== user.email || password !== user.password) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  // Sign JWT with user's email (could include more claims as needed)
  const token = jwt.sign({ email: user.email }, SECRET, { expiresIn: '1h' });
  res.json({ token });
}
