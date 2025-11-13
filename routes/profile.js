
// Profile routes for demonstration purposes
// All routes are protected by JWT middleware (verifyToken)
// Only get and update profile are implemented; registration and password management are omitted

import { Router } from 'express';
const router = Router();
import { getProfile, updateProfile } from '../controllers/profileController.js';
import verifyToken from '../middleware/verifyToken.js';

// GET /api/profile
// Returns the current user's profile (excluding password)
router.get('/', verifyToken, getProfile);

// PATCH /api/profile
// Updates the current user's profile fields (name, email, profilePicture)
router.patch('/', verifyToken, updateProfile);

// Export router for use in main app
export default router;
