import { Router } from 'express';
import { validateSearch } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// Search properties
router.get('/', validateSearch, asyncHandler(async (req, res) => {
  // Mock search results
  const properties = [
    {
      id: '1',
      name: 'Luxury Beach Villa',
      location: 'Miami Beach, FL',
      price: 250,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      amenities: ['Pool', 'WiFi', 'Kitchen']
    },
    {
      id: '2',
      name: 'Mountain Cabin',
      location: 'Aspen, CO',
      price: 180,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      amenities: ['Fireplace', 'WiFi', 'Parking']
    }
  ];
  
  res.json({ properties });
}));

export default router; 