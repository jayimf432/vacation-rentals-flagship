import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { getCollection } from '../config/database.js';
import { generateToken } from '../middleware/auth.js';
import { validateUserRegistration, validateUserLogin } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// Register new user
router.post('/register', validateUserRegistration, asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, phoneNumber, accountType } = req.body;

  const usersCollection = await getCollection('users');
  
  // Check if user already exists
  const existingUser = await usersCollection.findOne({ 
    $or: [{ email: email.toLowerCase() }, { phoneNumber }] 
  });

  if (existingUser) {
    return res.status(409).json({
      error: 'User already exists',
      message: existingUser.email === email.toLowerCase() 
        ? 'Email already registered' 
        : 'Phone number already registered'
    });
  }

  // Hash password
  const saltRounds = 12;
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  // Create new user
  const newUser = {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    phoneNumber: phoneNumber.trim(),
    accountType,
    role: 'user',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const result = await usersCollection.insertOne(newUser);
  
  // Generate JWT token
  const token = generateToken(result.insertedId.toString());

  // Return user data without password
  const userData = {
    id: result.insertedId,
    firstName: newUser.firstName,
    lastName: newUser.lastName,
    email: newUser.email,
    phoneNumber: newUser.phoneNumber,
    accountType: newUser.accountType,
    role: newUser.role
  };

  res.status(201).json({
    message: 'User registered successfully',
    user: userData,
    token
  });
}));

// Login user
router.post('/login', validateUserLogin, asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const usersCollection = await getCollection('users');
  
  // Find user by email
  const user = await usersCollection.findOne({ 
    email: email.toLowerCase().trim() 
  });

  if (!user) {
    return res.status(401).json({
      error: 'Authentication failed',
      message: 'Invalid email or password'
    });
  }

  // Verify password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  
  if (!isPasswordValid) {
    return res.status(401).json({
      error: 'Authentication failed',
      message: 'Invalid email or password'
    });
  }

  // Generate JWT token
  const token = generateToken(user._id.toString());

  // Return user data without password
  const userData = {
    id: user._id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phoneNumber: user.phoneNumber,
    accountType: user.accountType,
    role: user.role
  };

  res.json({
    message: 'Login successful',
    user: userData,
    token
  });
}));

// Get current user profile
router.get('/me', asyncHandler(async (req, res) => {
  // This route will be protected by auth middleware
  // User data will be available in req.user
  res.json({
    user: req.user
  });
}));

// Logout (client-side token removal)
router.post('/logout', (req, res) => {
  res.json({
    message: 'Logged out successfully'
  });
});

export default router; 