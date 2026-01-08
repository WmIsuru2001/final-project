# Location-Based Boarding Room Recommendation System

A full-stack MERN application that helps university students find and book boarding rooms based on location, price, facilities, and ratings. The system supports three user roles: Admin, Room Owners, and Students.

## 🎯 Features

### For Students
- ✅ Browse and search rooms by location, price, and facilities
- ✅ Location-based search with Google Maps integration
- ✅ View detailed room information with images and amenities
- ✅ Book rooms directly through the platform
- ✅ Save favorite rooms
- ✅ Write and read reviews
- ✅ Manage bookings and profile

### For Room Owners
- ✅ Register and create room listings
- ✅ Manage room details (price, facilities, availability)
- ✅ Upload room images
- ✅ Set geolocation coordinates
- ✅ Manage booking requests
- ✅ View analytics and statistics

### For Administrators
- ✅ Manage all users (students and owners)
- ✅ Approve/block users
- ✅ Moderate room listings
- ✅ View system-wide statistics
- ✅ Monitor platform activity

### Additional Features
- 🔐 JWT-based authentication
- 🎨 Responsive Tailwind CSS UI
- 📍 Google Maps integration
- ⭐ Rating and review system
- 💰 Advanced filtering by price, facilities, and location
- 📱 Mobile-friendly design
- 🔔 Toast notifications
- 📊 Dashboard analytics

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Axios** - HTTP client
- **React Google Maps API** - Map integration
- **React Icons** - Icon library
- **React Toastify** - Notifications

## 📁 Project Structure

```
boarding-rooms/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── admin.controller.js
│   │   │   ├── auth.controller.js
│   │   │   ├── booking.controller.js
│   │   │   ├── review.controller.js
│   │   │   ├── room.controller.js
│   │   │   └── user.controller.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── validation.js
│   │   ├── models/
│   │   │   ├── Booking.js
│   │   │   ├── Review.js
│   │   │   ├── Room.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── admin.routes.js
│   │   │   ├── auth.routes.js
│   │   │   ├── booking.routes.js
│   │   │   ├── review.routes.js
│   │   │   ├── room.routes.js
│   │   │   └── user.routes.js
│   │   └── utils/
│   │       ├── jwt.js
│   │       └── seedAdmin.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Footer.jsx
    │   │   ├── Layout.jsx
    │   │   ├── LoadingSpinner.jsx
    │   │   ├── Modal.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── Pagination.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   └── RoomCard.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── admin/
    │   │   ├── owner/
    │   │   ├── student/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── RoomDetails.jsx
    │   │   └── RoomList.jsx
    │   ├── services/
    │   │   └── api.service.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    └── vite.config.js
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn
- Google Maps API Key (optional but recommended)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/boarding-rooms
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
GOOGLE_MAPS_API_KEY=your_google_maps_api_key (optional)
```

5. Start MongoDB service (if not running):
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

6. Seed admin user (optional):
```bash
npm run seed
```
This creates an admin account:
- Email: admin@boardingrooms.com
- Password: admin123456

7. Start the backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

5. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📝 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "phone": "1234567890",
  "university": "MIT"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile
```http
GET /api/auth/me
Authorization: Bearer {token}
```

### Room Endpoints

#### Get All Rooms
```http
GET /api/rooms?search=wifi&university=MIT&minPrice=100&maxPrice=500
```

#### Search by Location
```http
GET /api/rooms/search?longitude=-73.935242&latitude=40.730610&maxDistance=5000
```

#### Get Room Details
```http
GET /api/rooms/:id
```

#### Create Room (Owner)
```http
POST /api/rooms
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Cozy Single Room",
  "description": "Comfortable room near campus",
  "price": 300,
  "address": "123 Main St",
  "university": "MIT",
  "location": {
    "coordinates": [-73.935242, 40.730610]
  },
  "facilities": ["WiFi", "Parking", "Meals"],
  "roomType": "single",
  "gender": "any"
}
```

#### Update Room (Owner)
```http
PUT /api/rooms/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "price": 350,
  "availability": true
}
```

#### Delete Room (Owner)
```http
DELETE /api/rooms/:id
Authorization: Bearer {token}
```

### Booking Endpoints

#### Create Booking (Student)
```http
POST /api/bookings
Authorization: Bearer {token}
Content-Type: application/json

{
  "roomId": "room_id_here",
  "checkInDate": "2026-02-01",
  "duration": 6,
  "message": "Looking forward to staying here!"
}
```

#### Get My Bookings
```http
GET /api/bookings/my-bookings
Authorization: Bearer {token}
```

#### Update Booking Status (Owner)
```http
PUT /api/bookings/:id/status
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "confirmed"
}
```

### Review Endpoints

#### Create Review (Student)
```http
POST /api/reviews
Authorization: Bearer {token}
Content-Type: application/json

{
  "roomId": "room_id_here",
  "rating": 5,
  "comment": "Excellent room and great location!",
  "cleanliness": 5,
  "location": 5,
  "facilities": 4,
  "valueForMoney": 5
}
```

#### Get Room Reviews
```http
GET /api/reviews/room/:roomId
```

### Admin Endpoints

#### Get All Users
```http
GET /api/admin/users?role=student&status=active
Authorization: Bearer {admin_token}
```

#### Update User Status
```http
PUT /api/admin/users/:id/status
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "status": "blocked"
}
```

#### Get Statistics
```http
GET /api/admin/stats
Authorization: Bearer {admin_token}
```

## 🔐 User Roles & Permissions

### Student
- Register and login
- Browse and search rooms
- View room details
- Book rooms
- Add favorites
- Write reviews
- Manage profile

### Owner
- Register and login
- Create room listings
- Upload images and set location
- Update room details
- Manage bookings
- View statistics

### Admin
- Manage users (approve/block)
- Manage rooms (moderate/delete)
- View system statistics
- Monitor activity

## 🗺️ Google Maps Setup

1. Get a Google Maps API Key from [Google Cloud Console](https://console.cloud.google.com/)

2. Enable these APIs:
   - Maps JavaScript API
   - Places API (optional)
   - Geocoding API (optional)

3. Add the key to both `.env` files:
   - Backend: `GOOGLE_MAPS_API_KEY=your_key`
   - Frontend: `VITE_GOOGLE_MAPS_API_KEY=your_key`

## 🧪 Testing the Application

### 1. Test User Registration
- Go to `/register`
- Create a student account
- Create an owner account

### 2. Test Room Creation (Owner)
- Login as owner
- Navigate to "Add Room"
- Fill in room details with coordinates (e.g., -73.935242, 40.730610 for NYC)
- Submit the form

### 3. Test Room Search (Student)
- Login as student
- Browse rooms on `/rooms`
- Use filters to search
- Click on a room to view details

### 4. Test Booking
- As a student, open a room details page
- Click "Book Now"
- Fill in booking details
- Submit booking request

### 5. Test Admin Functions
- Login with admin credentials
- View user management
- Moderate rooms
- Check statistics

## 📦 Production Deployment

### Backend Deployment (Example: Heroku)

1. Create `Procfile`:
```
web: node server.js
```

2. Set environment variables in Heroku dashboard

3. Deploy:
```bash
heroku create your-app-name
git push heroku main
```

### Frontend Deployment (Example: Vercel)

1. Build the app:
```bash
npm run build
```

2. Deploy to Vercel:
```bash
vercel deploy
```

3. Set environment variables in Vercel dashboard

### Database (MongoDB Atlas)

1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Update `MONGODB_URI` in production environment

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error**
```bash
# Check if MongoDB is running
mongosh

# Restart MongoDB service
sudo systemctl restart mongod  # Linux
net start MongoDB  # Windows
```

**Port Already in Use**
```bash
# Change PORT in .env file or kill the process
lsof -ti:5000 | xargs kill  # Mac/Linux
netstat -ano | findstr :5000  # Windows
```

### Frontend Issues

**Module Not Found**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**API Connection Error**
- Check if backend is running on port 5000
- Verify `VITE_API_URL` in frontend `.env`
- Check CORS settings in backend

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Google Maps API](https://developers.google.com/maps)

## 🤝 Contributing

This is a university project. For improvements:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

Created as a final year university project demonstrating full-stack MERN development skills.

## 🙏 Acknowledgments

- University faculty for guidance
- Open-source community
- Stack Overflow community
- React and Node.js teams

---

**Note**: This application is for educational purposes. For production use, implement additional security measures, error handling, and testing.
