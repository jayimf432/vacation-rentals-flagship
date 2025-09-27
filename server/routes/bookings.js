import { Router } from 'express';
import { authenticateToken, requireAccountType } from '../middleware/auth.js';
import { validatePropertyCreation, validateId } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// Import original data functions
import { bookingsData } from '../../data/index.js';
import { propertyData } from '../../data/index.js';
import { usersData } from '../../data/index.js';
import validation from '../../validation.js';

// Demo booking endpoint (no auth required for testing)
router.post('/demo', asyncHandler(async (req, res) => {
  const { propertyId, propertyName, checkIn, checkOut, guests, user } = req.body;
  
  console.log('📅 Demo booking request:', {
    propertyId,
    propertyName,
    checkIn,
    checkOut,
    guests,
    user: user ? user.name : 'Anonymous'
  });
  
  // Mock booking creation
  const booking = {
    id: Date.now().toString(),
    propertyId,
    propertyName,
    userId: user ? user.email : 'demo-user',
    userName: user ? user.name : 'Demo User',
    checkIn: checkIn || '2024-02-01',
    checkOut: checkOut || '2024-02-05',
    guests: guests || 2,
    totalPrice: Math.floor(Math.random() * 500) + 200,
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };
  
  res.status(201).json({ 
    message: 'Booking confirmed successfully!',
    booking,
    note: 'This is a demo booking. In production, this would integrate with payment processing.'
  });
}));

// Modern API: Get all bookings (requires auth)
router.get('/', authenticateToken, asyncHandler(async (req, res) => {
  try {
    const bookings = await bookingsData.getAllBookings();
    res.json({ bookings });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
}));

// Modern API: Create booking (requires auth)
router.post('/', authenticateToken, asyncHandler(async (req, res) => {
  const { property_id, checkInDate, checkOutDate, totalPrice } = req.body;
  
  if (!property_id || !checkInDate || !checkOutDate || !totalPrice) {
    return res.status(400).json({ error: 'Missing required booking information' });
  }

  try {
    const newBooking = await bookingsData.createBooking(
      req.user.id, // From JWT token
      property_id,
      checkInDate,
      checkOutDate,
      totalPrice
    );

    res.status(201).json({
      message: 'Booking created successfully',
      booking: newBooking,
      redirectUrl: '/payment'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create booking' });
  }
}));

// Modern API: Get booking by ID
router.get('/:id', authenticateToken, asyncHandler(async (req, res) => {
  try {
    req.params.id = validation.checkId(req.params.id, 'ID URL Param');
  } catch (e) {
    return res.status(400).json({ error: e });
  }

  try {
    const booking = await bookingsData.getBookingById(req.params.id);
    res.json({ booking });
  } catch (e) {
    res.status(404).json({ error: 'Booking not found' });
  }
}));

// Modern API: Update booking
router.put('/:id', authenticateToken, asyncHandler(async (req, res) => {
  const { checkInDate, checkOutDate, totalPrice } = req.body;
  
  if (!checkInDate || !checkOutDate || !totalPrice) {
    return res.status(400).json({ error: 'Missing required booking information' });
  }

  try {
    req.params.id = validation.checkId(req.params.id, 'ID URL Param');
  } catch (e) {
    return res.status(400).json({ error: e });
  }

  try {
    const updatedBooking = await bookingsData.updateBookingPut(
      req.params.id,
      checkInDate,
      checkOutDate,
      totalPrice
    );
    res.json({ booking: updatedBooking });
  } catch (e) {
    let status = e[0] ? e[0] : 500;
    let message = e[1] ? e[1] : 'Internal Server Error';
    res.status(status).json({ error: message });
  }
}));

// Modern API: Delete booking
router.delete('/:id', authenticateToken, asyncHandler(async (req, res) => {
  try {
    req.params.id = validation.checkId(req.params.id);
  } catch (e) {
    return res.status(400).json({ error: e });
  }

  try {
    const deletedBooking = await bookingsData.removeBookingById(req.params.id);
    res.json({ message: 'Booking deleted successfully', booking: deletedBooking });
  } catch (e) {
    let status = e[0] ? e[0] : 500;
    let message = e[1] ? e[1] : 'Internal Server Error';
    res.status(status).json({ error: message });
  }
}));

// Get user bookings
router.get('/', authenticateToken, asyncHandler(async (req, res) => {
  // Mock data for now
  const bookings = [
    {
      id: '1',
      propertyName: 'Luxury Beach Villa',
      checkIn: '2024-02-01',
      checkOut: '2024-02-05',
      totalPrice: 1000,
      status: 'confirmed'
    }
  ];
  
  res.json({ bookings });
}));

// Create new property (hosts only)
router.post('/', authenticateToken, requireAccountType(['host']), validatePropertyCreation, asyncHandler(async (req, res) => {
  res.status(201).json({ message: 'Property created successfully' });
}));

export default router; 