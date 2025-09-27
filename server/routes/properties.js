import { Router } from 'express';
import { authenticateToken, requireAccountType } from '../middleware/auth.js';
import { validatePropertyCreation, validateId } from '../middleware/validation.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// Import original data functions
import { propertyData } from '../../data/index.js';
import validation from '../../validation.js';

// Mock properties data - Airbnb style (fallback)
const mockProperties = [
  {
    id: '1',
    name: 'Luxury Beach Villa',
    location: 'Miami Beach, FL',
    price: 250,
    rating: 4.8,
    reviewCount: 127,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    amenities: ['Pool', 'WiFi', 'Kitchen', 'Beach Access', 'Parking'],
    type: 'Entire villa',
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    description: 'Stunning beachfront villa with panoramic ocean views'
  },
  {
    id: '2',
    name: 'Cozy Mountain Cabin',
    location: 'Aspen, CO',
    price: 180,
    rating: 4.9,
    reviewCount: 89,
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    amenities: ['Fireplace', 'WiFi', 'Kitchen', 'Mountain View', 'Ski Access'],
    type: 'Entire cabin',
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    description: 'Rustic luxury cabin with stunning mountain views'
  },
  {
    id: '3',
    name: 'Modern Downtown Loft',
    location: 'New York, NY',
    price: 320,
    rating: 4.7,
    reviewCount: 203,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    amenities: ['Gym', 'WiFi', 'Kitchen', 'City View', 'Doorman'],
    type: 'Entire apartment',
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    description: 'Sleek modern loft in the heart of Manhattan'
  },
  {
    id: '4',
    name: 'Tropical Paradise Villa',
    location: 'Bali, Indonesia',
    price: 150,
    rating: 4.9,
    reviewCount: 156,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424dee2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    amenities: ['Infinity Pool', 'WiFi', 'Kitchen', 'Ocean View', 'Garden'],
    type: 'Entire villa',
    guests: 6,
    bedrooms: 3,
    bathrooms: 3,
    description: 'Breathtaking villa with infinity pool and ocean views'
  },
  {
    id: '5',
    name: 'Historic City Apartment',
    location: 'Paris, France',
    price: 280,
    rating: 4.6,
    reviewCount: 94,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    amenities: ['Balcony', 'WiFi', 'Kitchen', 'Eiffel Tower View', 'Historic'],
    type: 'Entire apartment',
    guests: 3,
    bedrooms: 1,
    bathrooms: 1,
    description: 'Charming apartment in historic Paris neighborhood'
  },
  {
    id: '6',
    name: 'Desert Oasis Retreat',
    location: 'Sedona, AZ',
    price: 200,
    rating: 4.8,
    reviewCount: 67,
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    amenities: ['Hot Tub', 'WiFi', 'Kitchen', 'Desert View', 'Hiking'],
    type: 'Entire house',
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    description: 'Peaceful desert retreat with stunning red rock views'
  },
  {
    id: '7',
    name: 'Lakefront Cottage',
    location: 'Lake Tahoe, CA',
    price: 220,
    rating: 4.7,
    reviewCount: 112,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    amenities: ['Lake Access', 'WiFi', 'Kitchen', 'Lake View', 'Boat Dock'],
    type: 'Entire cottage',
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    description: 'Charming lakefront cottage with private dock'
  },
  {
    id: '8',
    name: 'Urban Rooftop Penthouse',
    location: 'Los Angeles, CA',
    price: 450,
    rating: 4.9,
    reviewCount: 78,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    amenities: ['Rooftop Deck', 'WiFi', 'Kitchen', 'City View', 'Pool'],
    type: 'Entire penthouse',
    guests: 6,
    bedrooms: 3,
    bathrooms: 3,
    description: 'Luxurious rooftop penthouse with panoramic city views'
  }
];

// Modern API: Get all properties (with database integration)
router.get('/', asyncHandler(async (req, res) => {
  const { search, minPrice, maxPrice, guests, type } = req.query;
  
  try {
    // Try to get properties from database first
    const dbProperties = await propertyData.getAllProperties();
    
    if (dbProperties && dbProperties.length > 0) {
      // Use database properties
      let filteredProperties = [...dbProperties];
      
      // Apply filters
      if (search) {
        filteredProperties = filteredProperties.filter(property => 
          property.name.toLowerCase().includes(search.toLowerCase()) ||
          property.location.toLowerCase().includes(search.toLowerCase())
        );
      }
      
      if (minPrice) {
        filteredProperties = filteredProperties.filter(property => property.price >= parseInt(minPrice));
      }
      
      if (maxPrice) {
        filteredProperties = filteredProperties.filter(property => property.price <= parseInt(maxPrice));
      }
      
      if (guests) {
        filteredProperties = filteredProperties.filter(property => property.guests >= parseInt(guests));
      }
      
      if (type) {
        filteredProperties = filteredProperties.filter(property => property.type.toLowerCase().includes(type.toLowerCase()));
      }
      
      res.json({ 
        properties: filteredProperties,
        total: filteredProperties.length,
        filters: { search, minPrice, maxPrice, guests, type },
        source: 'database'
      });
    } else {
      // Fallback to mock data
      let filteredProperties = [...mockProperties];
      
      // Apply filters
      if (search) {
        filteredProperties = filteredProperties.filter(property => 
          property.name.toLowerCase().includes(search.toLowerCase()) ||
          property.location.toLowerCase().includes(search.toLowerCase())
        );
      }
      
      if (minPrice) {
        filteredProperties = filteredProperties.filter(property => property.price >= parseInt(minPrice));
      }
      
      if (maxPrice) {
        filteredProperties = filteredProperties.filter(property => property.price <= parseInt(maxPrice));
      }
      
      if (guests) {
        filteredProperties = filteredProperties.filter(property => property.guests >= parseInt(guests));
      }
      
      if (type) {
        filteredProperties = filteredProperties.filter(property => property.type.toLowerCase().includes(type.toLowerCase()));
      }
      
      res.json({ 
        properties: filteredProperties,
        total: filteredProperties.length,
        filters: { search, minPrice, maxPrice, guests, type },
        source: 'mock_data'
      });
    }
  } catch (error) {
    console.log('Database error, using mock data:', error.message);
    
    // Fallback to mock data
    let filteredProperties = [...mockProperties];
    
    // Apply filters
    if (search) {
      filteredProperties = filteredProperties.filter(property => 
        property.name.toLowerCase().includes(search.toLowerCase()) ||
        property.location.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (minPrice) {
      filteredProperties = filteredProperties.filter(property => property.price >= parseInt(minPrice));
    }
    
    if (maxPrice) {
      filteredProperties = filteredProperties.filter(property => property.price <= parseInt(maxPrice));
    }
    
    if (guests) {
      filteredProperties = filteredProperties.filter(property => property.guests >= parseInt(guests));
    }
    
    if (type) {
      filteredProperties = filteredProperties.filter(property => property.type.toLowerCase().includes(type.toLowerCase()));
    }
    
    res.json({ 
      properties: filteredProperties,
      total: filteredProperties.length,
      filters: { search, minPrice, maxPrice, guests, type },
      source: 'mock_data_fallback'
    });
  }
}));

// Modern API: Get property by ID
router.get('/:id', asyncHandler(async (req, res) => {
  try {
    req.params.id = validation.checkId(req.params.id, 'ID URL Param');
  } catch (e) {
    return res.status(400).json({ error: e });
  }

  try {
    // Try to get from database first
    const property = await propertyData.getPropertyById(req.params.id);
    
    if (property) {
      res.json({ property, source: 'database' });
    } else {
      // Fallback to mock data
      const mockProperty = mockProperties.find(p => p.id === req.params.id);
      
      if (mockProperty) {
        res.json({ property: mockProperty, source: 'mock_data' });
      } else {
        res.status(404).json({ error: 'Property not found' });
      }
    }
  } catch (error) {
    console.log('Database error, checking mock data:', error.message);
    
    // Fallback to mock data
    const mockProperty = mockProperties.find(p => p.id === req.params.id);
    
    if (mockProperty) {
      res.json({ property: mockProperty, source: 'mock_data_fallback' });
    } else {
      res.status(404).json({ error: 'Property not found' });
    }
  }
}));

// Modern API: Create property (hosts only)
router.post('/', authenticateToken, requireAccountType(['host']), validatePropertyCreation, asyncHandler(async (req, res) => {
  try {
    const newProperty = await propertyData.createProperty(req.body);
    res.status(201).json({ 
      message: 'Property created successfully',
      property: newProperty
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create property' });
  }
}));

// Modern API: Update property
router.put('/:id', authenticateToken, requireAccountType(['host']), asyncHandler(async (req, res) => {
  try {
    req.params.id = validation.checkId(req.params.id, 'ID URL Param');
  } catch (e) {
    return res.status(400).json({ error: e });
  }

  try {
    const updatedProperty = await propertyData.updateProperty(req.params.id, req.body);
    res.json({ 
      message: 'Property updated successfully',
      property: updatedProperty
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update property' });
  }
}));

// Modern API: Delete property
router.delete('/:id', authenticateToken, requireAccountType(['host']), asyncHandler(async (req, res) => {
  try {
    req.params.id = validation.checkId(req.params.id);
  } catch (e) {
    return res.status(400).json({ error: e });
  }

  try {
    const deletedProperty = await propertyData.removePropertyById(req.params.id);
    res.json({ 
      message: 'Property deleted successfully',
      property: deletedProperty
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete property' });
  }
}));

export default router; 