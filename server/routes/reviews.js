import { Router } from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { validateReviewCreation } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// Get property reviews
router.get('/property/:propertyId', asyncHandler(async (req, res) => {
  // Mock data for now
  const reviews = [
    {
      id: '1',
      user: 'John D.',
      rating: 5,
      comment: 'Great property!',
      date: '2024-01-15'
    }
  ];
  
  res.json({ reviews });
}));

// Create review
router.post('/', authenticateToken, validateReviewCreation, asyncHandler(async (req, res) => {
  res.status(201).json({ message: 'Review created successfully' });
}));

export default router; 