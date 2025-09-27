import { Router } from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// Create checkout session
router.post('/create-checkout-session', authenticateToken, asyncHandler(async (req, res) => {
  // Mock payment processing
  res.json({ 
    message: 'Checkout session created',
    sessionUrl: 'https://checkout.stripe.com/pay/cs_test_...'
  });
}));

// Payment success
router.get('/success', asyncHandler(async (req, res) => {
  res.json({ message: 'Payment successful' });
}));

// Payment cancel
router.get('/cancel', asyncHandler(async (req, res) => {
  res.json({ message: 'Payment cancelled' });
}));

export default router; 