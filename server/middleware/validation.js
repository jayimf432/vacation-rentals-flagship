import { body, param, query, validationResult } from 'express-validator';

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      error: 'Validation failed', 
      details: errors.array() 
    });
  }
  next();
};

// User validation rules
export const validateUserRegistration = [
  body('firstName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters'),
  body('lastName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Last name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('password')
    .isLength({ min: 8 })
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must be at least 8 characters with uppercase, lowercase, number, and special character'),
  body('phoneNumber')
    .matches(/^\+?[\d\s-()]+$/)
    .withMessage('Please provide a valid phone number'),
  body('accountType')
    .isIn(['guest', 'host'])
    .withMessage('Account type must be either guest or host'),
  handleValidationErrors
];

export const validateUserLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  handleValidationErrors
];

// Property validation rules
export const validatePropertyCreation = [
  body('propertyName')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Property name must be between 3 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  body('numberOfRooms')
    .isInt({ min: 1, max: 20 })
    .withMessage('Number of rooms must be between 1 and 20'),
  body('numberOfBathrooms')
    .isFloat({ min: 0.5, max: 10 })
    .withMessage('Number of bathrooms must be between 0.5 and 10'),
  body('pricePerNight')
    .isFloat({ min: 10, max: 10000 })
    .withMessage('Price per night must be between $10 and $10,000'),
  body('address')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Address must be between 5 and 200 characters'),
  body('latitude')
    .isFloat({ min: -90, max: 90 })
    .withMessage('Invalid latitude value'),
  body('longitude')
    .isFloat({ min: -180, max: 180 })
    .withMessage('Invalid longitude value'),
  body('amenities')
    .isArray({ min: 1, max: 20 })
    .withMessage('Amenities must be an array with 1-20 items'),
  handleValidationErrors
];

// Booking validation rules
export const validateBookingCreation = [
  body('propertyId')
    .isMongoId()
    .withMessage('Invalid property ID'),
  body('checkInDate')
    .isISO8601()
    .custom((value) => {
      const checkIn = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (checkIn < today) {
        throw new Error('Check-in date cannot be in the past');
      }
      return true;
    })
    .withMessage('Check-in date must be in the future'),
  body('checkOutDate')
    .isISO8601()
    .custom((value, { req }) => {
      const checkIn = new Date(req.body.checkInDate);
      const checkOut = new Date(value);
      if (checkOut <= checkIn) {
        throw new Error('Check-out date must be after check-in date');
      }
      return true;
    })
    .withMessage('Check-out date must be after check-in date'),
  handleValidationErrors
];

// Review validation rules
export const validateReviewCreation = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('feedback')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Review must be between 10 and 500 characters'),
  handleValidationErrors
];

// ID validation
export const validateId = [
  param('id')
    .isMongoId()
    .withMessage('Invalid ID format'),
  handleValidationErrors
];

// Search validation
export const validateSearch = [
  query('location')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Location must be between 2 and 100 characters'),
  query('checkIn')
    .optional()
    .isISO8601()
    .withMessage('Invalid check-in date format'),
  query('checkOut')
    .optional()
    .isISO8601()
    .withMessage('Invalid check-out date format'),
  query('guests')
    .optional()
    .isInt({ min: 1, max: 20 })
    .withMessage('Number of guests must be between 1 and 20'),
  query('priceMin')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Minimum price must be positive'),
  query('priceMax')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Maximum price must be positive'),
  handleValidationErrors
]; 