

// Use a hardcoded user.
// All changes here are in-memory and will be lost if the server restarts.
let user = { name: 'Test User', email: 'user@example.com', password: 'password123', profilePicture: '' };


/**
 * Returns the user's profile information.
 */

export function getProfile(req, res) {
  res.json({ name: user.name, email: user.email, profilePicture: user.profilePicture });
}

/**
 * Updates the user's profile fields if provided in the request body.
 * No validation or authentication is performed here; this is for demo only.
 * Only name, email, and profilePicture can be updated (password is ignored).
 */

export function updateProfile(req, res) {
  const { name, email, profilePicture } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;
  if (profilePicture) user.profilePicture = profilePicture;
  res.json({ name: user.name, email: user.email, profilePicture: user.profilePicture });
}
