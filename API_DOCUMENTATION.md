# API Endpoints Reference

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected routes require JWT token in Authorization header:
```
Authorization: Bearer {your_jwt_token}
```

---

## Auth Routes (`/api/auth`)

### Register User
**POST** `/api/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "phone": "1234567890",
  "university": "MIT"
}
```
**Response**: `201 Created`
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": { ... },
    "token": "jwt_token_here"
  }
}
```

### Login
**POST** `/api/auth/login`
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Current User
**GET** `/api/auth/me` 🔒

### Update Profile
**PUT** `/api/auth/profile` 🔒
```json
{
  "name": "John Updated",
  "phone": "0987654321"
}
```

### Change Password
**PUT** `/api/auth/change-password` 🔒
```json
{
  "currentPassword": "oldpass123",
  "newPassword": "newpass123"
}
```

---

## Room Routes (`/api/rooms`)

### Get All Rooms
**GET** `/api/rooms`

**Query Parameters:**
- `search` - Text search
- `university` - Filter by university
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `facilities` - Array of facilities
- `roomType` - single/shared/studio/apartment
- `gender` - male/female/any
- `sortBy` - createdAt/price/rating
- `order` - asc/desc
- `page` - Page number
- `limit` - Items per page

**Example:**
```
GET /api/rooms?university=MIT&minPrice=100&maxPrice=500&sortBy=price&order=asc&page=1&limit=12
```

### Search by Location
**GET** `/api/rooms/search`

**Query Parameters:**
- `longitude` - Longitude coordinate (required)
- `latitude` - Latitude coordinate (required)
- `maxDistance` - Maximum distance in meters (default: 10000)
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `facilities` - Array of facilities

**Example:**
```
GET /api/rooms/search?longitude=-73.935242&latitude=40.730610&maxDistance=5000
```

### Get Featured Rooms
**GET** `/api/rooms/featured`

### Get Room by ID
**GET** `/api/rooms/:id`

### Create Room (Owner Only)
**POST** `/api/rooms` 🔒 👤 Owner/Admin
```json
{
  "title": "Cozy Single Room Near Campus",
  "description": "A comfortable single room with all amenities",
  "price": 300,
  "address": "123 Main Street, Cambridge, MA",
  "university": "MIT",
  "location": {
    "coordinates": [-71.0942, 42.3601]
  },
  "facilities": ["WiFi", "Parking", "Meals", "Laundry"],
  "images": [
    "https://example.com/image1.jpg",
    "https://example.com/image2.jpg"
  ],
  "roomType": "single",
  "capacity": 1,
  "gender": "any"
}
```

### Update Room (Owner Only)
**PUT** `/api/rooms/:id` 🔒 👤 Owner/Admin
```json
{
  "price": 350,
  "facilities": ["WiFi", "Parking", "Meals", "AC"],
  "availability": true
}
```

### Delete Room (Owner Only)
**DELETE** `/api/rooms/:id` 🔒 👤 Owner/Admin

### Update Availability (Owner Only)
**PATCH** `/api/rooms/:id/availability` 🔒 👤 Owner/Admin
```json
{
  "availability": false
}
```

### Get Owner's Rooms
**GET** `/api/rooms/owner/my-rooms` 🔒 👤 Owner

---

## Booking Routes (`/api/bookings`)

### Create Booking (Student Only)
**POST** `/api/bookings` 🔒 👤 Student
```json
{
  "roomId": "room_id_here",
  "checkInDate": "2026-03-01",
  "duration": 6,
  "message": "Looking forward to staying here!"
}
```

### Get My Bookings
**GET** `/api/bookings/my-bookings` 🔒

**Query Parameters:**
- `status` - pending/confirmed/cancelled/completed
- `page` - Page number
- `limit` - Items per page

### Get Booking by ID
**GET** `/api/bookings/:id` 🔒

### Update Booking Status (Owner Only)
**PUT** `/api/bookings/:id/status` 🔒 👤 Owner/Admin
```json
{
  "status": "confirmed"
}
```

### Cancel Booking (Student)
**PUT** `/api/bookings/:id/cancel` 🔒 👤 Student/Admin

### Delete Booking (Admin Only)
**DELETE** `/api/bookings/:id` 🔒 👤 Admin

---

## Review Routes (`/api/reviews`)

### Create Review (Student Only)
**POST** `/api/reviews` 🔒 👤 Student
```json
{
  "roomId": "room_id_here",
  "rating": 5,
  "comment": "Excellent room! Clean and comfortable.",
  "cleanliness": 5,
  "location": 5,
  "facilities": 4,
  "valueForMoney": 5
}
```

### Get Room Reviews
**GET** `/api/reviews/room/:roomId`

**Query Parameters:**
- `page` - Page number
- `limit` - Items per page

### Get My Reviews
**GET** `/api/reviews/my-reviews` 🔒 👤 Student

### Update Review
**PUT** `/api/reviews/:id` 🔒 👤 Student
```json
{
  "rating": 4,
  "comment": "Updated review comment"
}
```

### Delete Review
**DELETE** `/api/reviews/:id` 🔒 👤 Student/Admin

### Mark Review as Helpful
**PUT** `/api/reviews/:id/helpful` 🔒

---

## User Routes (`/api/users`)

### Get Favorites
**GET** `/api/users/favorites` 🔒 👤 Student

### Add to Favorites
**POST** `/api/users/favorites/:roomId` 🔒 👤 Student

### Remove from Favorites
**DELETE** `/api/users/favorites/:roomId` 🔒 👤 Student

---

## Admin Routes (`/api/admin`)

All admin routes require admin role 🔒 👤 Admin

### Get All Users
**GET** `/api/admin/users`

**Query Parameters:**
- `role` - student/owner/admin
- `status` - active/blocked/pending
- `search` - Search by name or email
- `page` - Page number
- `limit` - Items per page

### Get User by ID
**GET** `/api/admin/users/:id`

### Update User Status
**PUT** `/api/admin/users/:id/status`
```json
{
  "status": "blocked"
}
```

### Delete User
**DELETE** `/api/admin/users/:id`

### Get All Rooms
**GET** `/api/admin/rooms`

**Query Parameters:**
- `status` - pending/approved/rejected
- `search` - Text search
- `page` - Page number
- `limit` - Items per page

### Update Room Status
**PUT** `/api/admin/rooms/:id/status`
```json
{
  "status": "approved"
}
```

### Delete Room
**DELETE** `/api/admin/rooms/:id`

### Get Dashboard Statistics
**GET** `/api/admin/stats`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalUsers": 150,
    "totalStudents": 120,
    "totalOwners": 30,
    "totalRooms": 85,
    "totalBookings": 200,
    "activeRooms": 70,
    "pendingBookings": 15
  }
}
```

---

## Error Responses

All endpoints may return error responses in this format:

```json
{
  "success": false,
  "message": "Error message here",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

### Common HTTP Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (not logged in or invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

API is rate-limited to **100 requests per 15 minutes** per IP address.

---

## Notes

- 🔒 = Requires authentication
- 👤 = Requires specific role
- All dates should be in ISO 8601 format
- Coordinates format: `[longitude, latitude]`
- File uploads are not yet implemented (use image URLs)
