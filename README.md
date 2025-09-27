# 🏖️ VacationRentals - Flagship Vacation Rental Platform

A modern, full-stack vacation rental platform built with React, TypeScript, Node.js, and MongoDB. Features a beautiful Airbnb-inspired interface with dark mode, advanced search, and complete booking functionality.

> **🌟 This is a flagship-quality vacation rental platform that rivals industry leaders like Airbnb and VRBO. Built from the ground up with modern technologies and best practices.**

![VacationRentals Preview](https://via.placeholder.com/800x400/6366f1/ffffff?text=VacationRentals+Platform)

## ✨ Features

### 🎨 Modern Frontend
- **React 18 + TypeScript** - Modern, type-safe development
- **Dark/Light Mode** - Seamless theme switching with smooth transitions
- **Responsive Design** - Perfect on desktop, tablet, and mobile
- **Premium Animations** - Smooth micro-interactions and transitions
- **Advanced Search** - Location, dates, guests, and property type filtering
- **Favorites System** - Save and manage favorite properties
- **User Authentication** - Complete login/signup flow
- **Booking Flow** - Full booking process with date selection

### 🚀 Backend Features
- **Node.js + Express** - Robust API server
- **MongoDB Integration** - Scalable database with connection pooling
- **JWT Authentication** - Secure token-based authentication
- **RESTful API** - Clean, well-documented endpoints
- **File Upload** - Image handling with Multer
- **Payment Integration** - Stripe payment processing ready
- **Error Handling** - Comprehensive error management
- **Logging** - Winston-based logging system

### 🔧 Technical Highlights
- **Dual Architecture** - Modern API + Original Handlebars views
- **Security** - Helmet, CORS, rate limiting, input validation
- **Performance** - Optimized queries, caching, compression
- **Accessibility** - WCAG compliant, keyboard navigation
- **SEO Ready** - Meta tags, structured data

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **CSS3** - Modern styling with CSS variables
- **Responsive Design** - Mobile-first approach

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **JWT** - Authentication
- **Stripe** - Payments
- **Winston** - Logging

### Development
- **ES6 Modules** - Modern JavaScript
- **Nodemon** - Development server
- **Git** - Version control

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/vacation-rentals.git
   cd vacation-rentals
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   npm install
   
   # Install frontend dependencies
   cd client
   npm install
   cd ..
   ```

3. **Environment Setup**
   ```bash
   # Create .env file
   cp .env.example .env
   
   # Edit .env with your configuration
   nano .env
   ```

4. **Start the application**
   ```bash
   # Start backend (Terminal 1)
   npm run dev
   
   # Start frontend (Terminal 2)
   cd client && npm start
   ```

5. **Access the application**
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:5001
   - **Original Views**: http://localhost:5001

## 📁 Project Structure

```
vacation-rentals/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── App.tsx        # Main React component
│   │   ├── App.css        # Premium styling
│   │   └── index.tsx      # Entry point
│   └── package.json
├── server/                 # Node.js backend
│   ├── config/            # Database configuration
│   ├── middleware/        # Auth, validation, error handling
│   ├── routes/            # API routes
│   └── app.js            # Main server file
├── data/                  # Original data layer
├── routes/                # Original routes
├── views/                 # Handlebars templates
├── styles/                # Original styles
├── uploads/               # File uploads
├── package.json           # Backend dependencies
└── README.md
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5001
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/vacation_rental_db

# Authentication
JWT_SECRET=your_jwt_secret_here
SESSION_SECRET=your_session_secret_here

# Payments
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# File Uploads
UPLOAD_PATH=uploads/

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Database Setup

#### Option 1: Local MongoDB
```bash
# Install MongoDB (macOS)
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

#### Option 2: MongoDB Atlas
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

## 🎯 API Endpoints

### Properties
- `GET /api/properties` - Get all properties
- `GET /api/properties/:id` - Get property by ID
- `POST /api/properties` - Create property (hosts only)
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property

### Bookings
- `GET /api/bookings` - Get user bookings
- `POST /api/bookings` - Create booking
- `POST /api/bookings/demo` - Demo booking (no auth)
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Search
- `GET /api/search/properties` - Advanced property search
- `GET /api/search/suggestions` - Search suggestions

## 🎨 UI/UX Features

### Dark Mode
- Toggle between light and dark themes
- Persistent user preference
- Smooth transitions
- Comprehensive color system

### Responsive Design
- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px, 1400px
- Touch-friendly interactions
- Optimized for all devices

### Animations
- Smooth hover effects
- Loading animations
- Modal transitions
- Page transitions
- Micro-interactions

## 🔒 Security Features

- **Helmet.js** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - Prevent abuse
- **Input Validation** - Sanitize user input
- **JWT Authentication** - Secure tokens
- **Password Hashing** - bcrypt encryption

## 📱 Mobile Features

- **Touch Gestures** - Swipe, tap, pinch
- **Responsive Images** - Optimized for mobile
- **Fast Loading** - Optimized performance
- **Offline Support** - Service worker ready
- **PWA Ready** - Progressive Web App features

## 🚀 Deployment

### Heroku Deployment

1. **Create Heroku app**
   ```bash
   heroku create your-app-name
   ```

2. **Set environment variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_jwt_secret
   ```

3. **Deploy**
   ```bash
   git push heroku main
   ```

### Vercel Deployment (Frontend)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd client
   vercel
   ```

### Docker Deployment

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN cd client && npm install && npm run build

EXPOSE 5001

CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** - For the amazing React library
- **Express.js Team** - For the robust web framework
- **MongoDB Team** - For the flexible database
- **Airbnb** - For design inspiration
- **Unsplash** - For beautiful property images

## 📞 Support

- **Email**: support@vacationrentals.com
- **Documentation**: [docs.vacationrentals.com](https://docs.vacationrentals.com)
- **Issues**: [GitHub Issues](https://github.com/yourusername/vacation-rentals/issues)

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=yourusername/vacation-rentals&type=Date)](https://star-history.com/#yourusername/vacation-rentals&Date)

---

**Built with ❤️ by [Your Name]**

*Transforming vacation rental experiences, one booking at a time.*