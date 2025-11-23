# Elite Rentals - Car Rental Application

A premium luxury car rental application with user authentication and booking functionality.

## Features

- **User Authentication**: Secure login and signup with JWT tokens
- **MongoDB Database**: Persistent data storage
- **Modern UI**: Responsive design with premium styling
- **Real-time Notifications**: User-friendly feedback system

## Project Structure

```
car rental/
├── car_rental_frontend/     # Frontend HTML/CSS/JS files
├── models/                  # MongoDB schemas
├── controllers/             # Business logic
├── routes/                  # API routes
├── middleware/              # Authentication middleware
├── config/                  # Database configuration
├── server.js               # Main server file
├── package.json            # Dependencies
└── config.env              # Environment variables
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

1. Copy the `config.env` file and update the values:
```bash
MONGODB_URI=mongodb://localhost:27017/elite_rentals
JWT_SECRET=your_secure_jwt_secret_here
PORT=5000
NODE_ENV=development
```

2. For MongoDB Atlas, use your connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/elite_rentals
```

### 3. Start MongoDB

**Local MongoDB:**
```bash
# Start MongoDB service
mongod
```

**MongoDB Atlas:**
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
- Create a new cluster
- Get your connection string and update `config.env`

### 4. Start the Backend Server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

### 5. Test the API

Visit `http://localhost:5000/api/health` to check if the server is running.

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info (protected)
- `POST /api/auth/logout` - Logout user (protected)

### Health Check

- `GET /api/health` - Server health status

## Frontend Integration

The frontend is already configured to connect to the backend API. The authentication forms will automatically:

1. Send requests to the backend
2. Store JWT tokens in localStorage
3. Update the UI based on authentication state
4. Show success/error notifications

## Usage

1. Open `car_rental_frontend/car_rental_project.html` in your browser
2. Click "Sign Up" to create a new account
3. Click "Login" to sign in with existing credentials
4. The UI will update to show your logged-in state

## Security Features

- **Password Hashing**: Passwords are hashed using bcrypt
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured for secure cross-origin requests
- **Environment Variables**: Sensitive data stored in environment variables

## Development

### Adding New Features

1. Create new models in `models/`
2. Add controllers in `controllers/`
3. Define routes in `routes/`
4. Update the main server file if needed

### Database Schema

The User model includes:
- Name, email, phone (unique)
- Hashed password
- Role (user/admin)
- Account status
- Timestamps

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `config.env`
   - Verify network connectivity

2. **CORS Errors**
   - Check if frontend origin is in CORS configuration
   - Ensure backend is running on correct port

3. **JWT Token Issues**
   - Verify JWT_SECRET is set in environment
   - Check token expiration

### Logs

The server provides detailed logging for debugging:
- Connection status
- API requests
- Error messages
- Authentication events

## License

MIT License - feel free to use this project for learning and development.

## Support

For issues or questions, please check the troubleshooting section or create an issue in the repository. 