# 🚀 Quick Start Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js (v18+) installed: `node --version`
- ✅ MongoDB installed and running: `mongosh`
- ✅ npm or yarn: `npm --version`

## 5-Minute Setup

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Backend Environment
```bash
# Create .env file
cp .env.example .env

# Edit .env with your settings (or use defaults for local development)
# The default settings work for local development
```

### Step 3: Start MongoDB
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

### Step 4: Seed Admin User
```bash
npm run seed
```
**Admin Credentials:**
- Email: `admin@boardingrooms.com`
- Password: `admin123456`

### Step 5: Start Backend
```bash
npm run dev
```
✅ Backend running on http://localhost:5000

### Step 6: Install Frontend Dependencies
```bash
# Open a new terminal
cd frontend
npm install
```

### Step 7: Configure Frontend Environment
```bash
# Create .env file
cp .env.example .env

# The default settings work for local development
```

### Step 8: Start Frontend
```bash
npm run dev
```
✅ Frontend running on http://localhost:5173

## 🎉 You're Ready!

Open your browser and navigate to:
```
http://localhost:5173
```

## Test Accounts

### Admin
- Email: `admin@boardingrooms.com`
- Password: `admin123456`

### Create Your Own Accounts
1. Go to `/register`
2. Create a **Student** account
3. Create an **Owner** account (separate email)

## Quick Feature Test

### As Owner:
1. Login with owner account
2. Go to "Add Room" from dashboard
3. Fill in details:
   - Use coordinates: `-73.935242, 40.730610` (NYC example)
   - Add facilities like WiFi, Parking, Meals
4. Submit the room

### As Student:
1. Login with student account
2. Browse rooms at `/rooms`
3. Click on a room to view details
4. Click "Book Now" to make a booking

### As Admin:
1. Login with admin credentials
2. View all users and rooms
3. Manage user status
4. View statistics

## Common Issues & Solutions

### Issue: MongoDB Connection Error
```bash
# Start MongoDB service
# Windows:
net start MongoDB

# Linux:
sudo systemctl start mongod

# Mac:
brew services start mongodb-community
```

### Issue: Port 5000 Already in Use
```bash
# Option 1: Kill the process
# Windows:
netstat -ano | findstr :5000
taskkill /PID {PID_NUMBER} /F

# Linux/Mac:
lsof -ti:5000 | xargs kill

# Option 2: Change port in backend/.env
PORT=5001
```

### Issue: Frontend Can't Connect to Backend
1. Check if backend is running on port 5000
2. Verify `VITE_API_URL` in `frontend/.env`:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
3. Restart frontend dev server

### Issue: Google Maps Not Showing
1. Get API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Enable Maps JavaScript API
3. Add to `frontend/.env`:
   ```
   VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key
   ```
4. Restart frontend

## Development Workflow

### Making Changes

**Backend Changes:**
- Edit files in `backend/src/`
- Server auto-restarts with nodemon
- Check terminal for errors

**Frontend Changes:**
- Edit files in `frontend/src/`
- Browser auto-reloads with hot module replacement
- Check browser console for errors

### Testing API Endpoints

**Option 1: Use the Frontend**
- Login and use the UI

**Option 2: Use Postman/Thunder Client**
1. Import the API collection
2. Test individual endpoints
3. See `API_DOCUMENTATION.md` for details

**Option 3: Use curl**
```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@boardingrooms.com","password":"admin123456"}'
```

## Project Structure

```
boarding-rooms/
├── backend/          # Node.js + Express API
│   ├── src/
│   │   ├── controllers/   # Route handlers
│   │   ├── models/        # MongoDB schemas
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth, validation, etc.
│   │   └── utils/         # Helper functions
│   └── server.js          # Entry point
│
└── frontend/         # React + Vite app
    ├── src/
    │   ├── pages/         # Page components
    │   ├── components/    # Reusable components
    │   ├── context/       # React context
    │   └── services/      # API calls
    └── public/            # Static assets
```

## Next Steps

1. **Customize the UI**
   - Edit Tailwind colors in `frontend/tailwind.config.js`
   - Modify components in `frontend/src/components/`

2. **Add Sample Data**
   - Login as owner
   - Create multiple room listings
   - Add different prices, locations, facilities

3. **Test All Features**
   - Browse and filter rooms
   - Make bookings
   - Write reviews
   - Manage users (admin)

4. **Deploy to Production**
   - See `README.md` for deployment instructions
   - Configure production MongoDB (MongoDB Atlas)
   - Set up hosting (Heroku, Vercel, etc.)

## Getting Help

### Check Documentation
- `README.md` - Full documentation
- `API_DOCUMENTATION.md` - API reference
- Comments in code files

### Debug Tips
- Check browser console (F12) for frontend errors
- Check terminal for backend errors
- Use `console.log()` to debug
- Check MongoDB data: `mongosh` → `use boarding-rooms` → `db.rooms.find()`

### Resources
- [React Docs](https://react.dev/)
- [Express Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)

## Pro Tips

1. **Keep both terminals open** - one for backend, one for frontend
2. **Use VS Code** - Install ESLint and Prettier extensions
3. **Test incrementally** - Test each feature as you build
4. **Commit often** - Use Git to track your changes
5. **Check logs** - Always check terminal output for errors

---

**Happy Coding! 🎉**

If you encounter any issues, check the error messages carefully - they usually tell you exactly what's wrong!
