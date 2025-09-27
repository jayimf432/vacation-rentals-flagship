import { Router } from 'express';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// Get user profile
router.get('/profile', authenticateToken, asyncHandler(async (req, res) => {
  res.json({ user: req.user });
}));

// Update user profile
router.put('/profile', authenticateToken, asyncHandler(async (req, res) => {
  // Implementation for updating user profile
  res.json({ message: 'Profile updated successfully' });
}));

export default router; 