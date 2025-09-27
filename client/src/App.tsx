import React, { useState, useEffect } from 'react';
import './App.css';

interface Property {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  amenities: string[];
  type: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  description: string;
}

interface User {
  name: string;
  email: string;
  avatar?: string;
}

function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [guestCount, setGuestCount] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<string>('');
  const [user, setUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [bookingDates, setBookingDates] = useState({ checkIn: '', checkOut: '', guests: 1 });
  const [darkMode, setDarkMode] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    fetchProperties();
    // Simulate user login check
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
    // Check for saved favorites
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    // Apply dark mode to document
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const fetchProperties = async () => {
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (priceRange.min) params.append('minPrice', priceRange.min);
      if (priceRange.max) params.append('maxPrice', priceRange.max);
      if (guestCount) params.append('guests', guestCount);
      if (propertyType) params.append('type', propertyType);

      const response = await fetch(`/api/properties?${params}`);
      const data = await response.json();
      setProperties(data.properties || []);
    } catch (error) {
      console.log('Error fetching properties');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchProperties();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setPriceRange({ min: '', max: '' });
    setGuestCount('');
    setPropertyType('');
    fetchProperties();
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const userData = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      avatar: `https://ui-avatars.com/api/?name=${formData.get('name')}&background=6366f1&color=fff`
    };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setShowUserMenu(false);
  };

  const toggleFavorite = (propertyId: string) => {
    const newFavorites = favorites.includes(propertyId)
      ? favorites.filter(id => id !== propertyId)
      : [...favorites, propertyId];
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const openBookingModal = (property: Property) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    setSelectedProperty(property);
    setShowBookingModal(true);
  };

  const handleBooking = async () => {
    if (!selectedProperty || !user) return;

    try {
      setBookingStatus('Processing booking...');
      
      const bookingData = {
        propertyId: selectedProperty.id,
        propertyName: selectedProperty.name,
        checkIn: bookingDates.checkIn,
        checkOut: bookingDates.checkOut,
        guests: bookingDates.guests,
        user: user
      };

      const response = await fetch('/api/bookings/demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData)
      });

      const result = await response.json();
      
      if (response.ok) {
        setBookingStatus(`✅ Booking confirmed for ${selectedProperty.name}! Check your backend logs.`);
        setShowBookingModal(false);
        setTimeout(() => setBookingStatus(''), 5000);
      } else {
        setBookingStatus('❌ Booking failed. Please try again.');
        setTimeout(() => setBookingStatus(''), 3000);
      }
    } catch (error) {
      setBookingStatus('❌ Network error. Please try again.');
      setTimeout(() => setBookingStatus(''), 3000);
    }
  };

  return (
    <div className="App">
      {/* Modern Header */}
      <header className="modern-header">
        <div className="header-container">
          <div className="logo-section">
            <div className="logo">
              <span className="logo-icon">🏖️</span>
              <span className="logo-text">VacationRentals</span>
            </div>
          </div>

          <nav className="main-nav">
            <a href="#explore" className="nav-link">Explore</a>
            <a href="#host" className="nav-link">Become a Host</a>
            <a href="#help" className="nav-link">Help</a>
          </nav>

          <div className="user-section">
            <button 
              onClick={toggleDarkMode} 
              className="theme-toggle-btn"
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            
            <button 
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="view-toggle-btn"
              aria-label="Toggle view mode"
            >
              {viewMode === 'grid' ? '📋' : '⊞'}
            </button>

            {user ? (
              <div className="user-menu-container">
                <button 
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="user-menu-trigger"
                >
                  <img src={user.avatar} alt={user.name} className="user-avatar" />
                  <span className="user-name">{user.name}</span>
                  <span className="dropdown-arrow">▼</span>
                </button>
                
                {showUserMenu && (
                  <div className="user-dropdown">
                    <div className="user-info">
                      <img src={user.avatar} alt={user.name} className="dropdown-avatar" />
                      <div>
                        <div className="dropdown-name">{user.name}</div>
                        <div className="dropdown-email">{user.email}</div>
                      </div>
                    </div>
                    <div className="dropdown-divider"></div>
                    <a href="#profile" className="dropdown-item">Profile</a>
                    <a href="#bookings" className="dropdown-item">My Bookings</a>
                    <a href="#favorites" className="dropdown-item">
                      Favorites ({favorites.length})
                    </a>
                    <div className="dropdown-divider"></div>
                    <button onClick={handleLogout} className="dropdown-logout">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button onClick={() => setShowLoginModal(true)} className="login-btn">
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Find your perfect getaway
          </h1>
          <p className="hero-subtitle">
            Discover amazing vacation rentals around the world
          </p>
          
          <div className="hero-search">
            <div className="search-card">
              <div className="search-field">
                <label>Location</label>
                <input
                  type="text"
                  placeholder="Where are you going?"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="search-field">
                <label>Check in</label>
                <input
                  type="date"
                  value={bookingDates.checkIn}
                  onChange={(e) => setBookingDates({...bookingDates, checkIn: e.target.value})}
                />
              </div>
              <div className="search-field">
                <label>Check out</label>
                <input
                  type="date"
                  value={bookingDates.checkOut}
                  onChange={(e) => setBookingDates({...bookingDates, checkOut: e.target.value})}
                />
              </div>
              <div className="search-field">
                <label>Guests</label>
                <select 
                  value={bookingDates.guests} 
                  onChange={(e) => setBookingDates({...bookingDates, guests: parseInt(e.target.value)})}
                >
                  <option value={1}>1 guest</option>
                  <option value={2}>2 guests</option>
                  <option value={3}>3 guests</option>
                  <option value={4}>4 guests</option>
                  <option value={5}>5+ guests</option>
                </select>
              </div>
              <button onClick={handleSearch} className="search-btn">
                <span>🔍</span>
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Bar */}
      <section className="filters-section">
        <div className="filters-container">
          <div className="filter-chips">
            <button 
              className={`filter-chip ${!showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(false)}
            >
              All Properties
            </button>
            <button className="filter-chip">Beach</button>
            <button className="filter-chip">Mountain</button>
            <button className="filter-chip">City</button>
            <button className="filter-chip">Countryside</button>
          </div>
          
          <button 
            onClick={() => setShowFilters(!showFilters)} 
            className="advanced-filters-btn"
          >
            <span>⚙️</span>
            Filters
          </button>
        </div>
      </section>

      {/* Advanced Filters */}
      {showFilters && (
        <section className="advanced-filters">
          <div className="filters-panel">
            <div className="filters-content">
              <div className="filter-group">
                <label>Price Range</label>
                <div className="price-inputs">
                  <input
                    type="number"
                    placeholder="Min price"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange({...priceRange, min: e.target.value})}
                  />
                  <span>-</span>
                  <input
                    type="number"
                    placeholder="Max price"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange({...priceRange, max: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="filter-group">
                <label>Property Type</label>
                <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
                  <option value="">Any type</option>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="villa">Villa</option>
                  <option value="cabin">Cabin</option>
                  <option value="penthouse">Penthouse</option>
                </select>
              </div>
              
              <div className="filter-group">
                <label>Amenities</label>
                <div className="amenity-checkboxes">
                  <label><input type="checkbox" /> WiFi</label>
                  <label><input type="checkbox" /> Pool</label>
                  <label><input type="checkbox" /> Kitchen</label>
                  <label><input type="checkbox" /> Parking</label>
                </div>
              </div>
              
              <div className="filter-actions">
                <button onClick={handleSearch} className="apply-filters">
                  Apply Filters
                </button>
                <button onClick={clearFilters} className="clear-filters">
                  Clear All
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Booking Status */}
      {bookingStatus && (
        <div className="booking-status">
          {bookingStatus}
        </div>
      )}

      {/* Properties Section */}
      <main className="properties-section">
        <div className="properties-container">
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading amazing properties...</p>
            </div>
          ) : (
            <>
              <div className="results-header">
                <h2>{properties.length} properties found</h2>
                <div className="sort-options">
                  <select>
                    <option>Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Rating</option>
                  </select>
                </div>
              </div>
              
              <div className={`properties-container ${viewMode === 'list' ? 'list-view' : 'grid-view'}`}>
                {properties.map((property) => (
                  <div key={property.id} className="property-card">
                    <div className="property-image">
                      <img src={property.image} alt={property.name} />
                      <div className="property-badge">{property.type}</div>
                      <button 
                        className={`favorite-btn ${favorites.includes(property.id) ? 'favorited' : ''}`}
                        onClick={() => toggleFavorite(property.id)}
                        aria-label={favorites.includes(property.id) ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        {favorites.includes(property.id) ? '❤️' : '🤍'}
                      </button>
                      <div className="property-overlay">
                        <button 
                          className="quick-view-btn"
                          onClick={() => openBookingModal(property)}
                        >
                          Quick View
                        </button>
                      </div>
                    </div>
                    
                    <div className="property-content">
                      <div className="property-header">
                        <h3>{property.name}</h3>
                        <div className="rating">
                          <span className="stars">⭐ {property.rating}</span>
                          <span className="review-count">({property.reviewCount})</span>
                        </div>
                      </div>
                      
                      <p className="property-location">📍 {property.location}</p>
                      
                      <div className="property-details">
                        <span>{property.guests} guests</span>
                        <span>•</span>
                        <span>{property.bedrooms} bedrooms</span>
                        <span>•</span>
                        <span>{property.bathrooms} bathrooms</span>
                      </div>
                      
                      <div className="property-amenities">
                        {property.amenities.slice(0, 3).map((amenity, index) => (
                          <span key={index} className="amenity-tag">
                            {amenity}
                          </span>
                        ))}
                      </div>
                      
                      <div className="property-footer">
                        <div className="price">
                          <span className="price-amount">${property.price}</span>
                          <span className="price-period">/night</span>
                        </div>
                        <button 
                          className="book-btn"
                          onClick={() => openBookingModal(property)}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Welcome to VacationRentals</h2>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" name="name" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" required />
              </div>
              <button type="submit" className="submit-btn">Sign In</button>
            </form>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && selectedProperty && (
        <div className="modal-overlay" onClick={() => setShowBookingModal(false)}>
          <div className="modal-content booking-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Book {selectedProperty.name}</h2>
            <div className="booking-details">
              <div className="property-info">
                <img src={selectedProperty.image} alt={selectedProperty.name} />
                <div>
                  <h3>{selectedProperty.name}</h3>
                  <p>📍 {selectedProperty.location}</p>
                  <p>⭐ {selectedProperty.rating} ({selectedProperty.reviewCount} reviews)</p>
                </div>
              </div>
              
              <div className="booking-form">
                <div className="form-group">
                  <label>Check-in Date</label>
                  <input
                    type="date"
                    value={bookingDates.checkIn}
                    onChange={(e) => setBookingDates({...bookingDates, checkIn: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Check-out Date</label>
                  <input
                    type="date"
                    value={bookingDates.checkOut}
                    onChange={(e) => setBookingDates({...bookingDates, checkOut: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Number of Guests</label>
                  <select 
                    value={bookingDates.guests} 
                    onChange={(e) => setBookingDates({...bookingDates, guests: parseInt(e.target.value)})}
                  >
                    <option value={1}>1 guest</option>
                    <option value={2}>2 guests</option>
                    <option value={3}>3 guests</option>
                    <option value={4}>4 guests</option>
                    <option value={5}>5+ guests</option>
                  </select>
                </div>
                
                <div className="booking-summary">
                  <div className="price-breakdown">
                    <div className="price-line">
                      <span>${selectedProperty.price} × 4 nights</span>
                      <span>${selectedProperty.price * 4}</span>
                    </div>
                    <div className="price-line">
                      <span>Service fee</span>
                      <span>$50</span>
                    </div>
                    <div className="price-line total">
                      <span>Total</span>
                      <span>${selectedProperty.price * 4 + 50}</span>
                    </div>
                  </div>
                </div>
                
                <button onClick={handleBooking} className="confirm-booking-btn">
                  Confirm Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="modern-footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>VacationRentals</h3>
            <p>Find your perfect getaway with our curated selection of vacation rentals around the world.</p>
          </div>
          
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#safety">Safety</a></li>
              <li><a href="#cancellation">Cancellation</a></li>
              <li><a href="#accessibility">Accessibility</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Hosting</h4>
            <ul>
              <li><a href="#host">Become a Host</a></li>
              <li><a href="#hosting">Hosting Resources</a></li>
              <li><a href="#community">Community Forum</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#press">Press</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 VacationRentals. All rights reserved.</p>
          <div className="social-links">
            <a href="#facebook">Facebook</a>
            <a href="#twitter">Twitter</a>
            <a href="#instagram">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
