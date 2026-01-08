# 🚀 Deployment Guide

## Production Deployment Checklist

### Pre-Deployment
- [ ] Test all features locally
- [ ] Update environment variables
- [ ] Remove console.logs
- [ ] Set NODE_ENV to production
- [ ] Use strong JWT secret
- [ ] Set up MongoDB Atlas
- [ ] Get Google Maps API key
- [ ] Create production builds

---

## MongoDB Atlas Setup (Database)

### 1. Create Free Cluster
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up / Login
3. Create a new project
4. Build a database (Free tier M0)
5. Choose cloud provider and region

### 2. Configure Database Access
1. Database Access → Add New Database User
2. Set username and password
3. Save credentials securely

### 3. Configure Network Access
1. Network Access → Add IP Address
2. Click "Allow Access from Anywhere" (0.0.0.0/0)
3. Or add specific IPs for better security

### 4. Get Connection String
1. Go to Database → Connect
2. Choose "Connect your application"
3. Copy connection string
4. Replace `<password>` with your database password

**Example:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/boarding-rooms?retryWrites=true&w=majority
```

---

## Backend Deployment (Render.com) - FREE

### 1. Prepare Backend

Create `render.yaml` in backend folder:
```yaml
services:
  - type: web
    name: boarding-room-api
    env: node
    plan: free
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: MONGODB_URI
        sync: false
      - key: JWT_SECRET
        sync: false
      - key: CLIENT_URL
        sync: false
```

### 2. Deploy to Render
1. Go to [render.com](https://render.com/)
2. Sign up with GitHub
3. New → Web Service
4. Connect your repository
5. Select backend folder
6. Configure:
   - Name: `boarding-room-api`
   - Environment: Node
   - Build Command: `npm install`
   - Start Command: `npm start`

### 3. Add Environment Variables
```
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key_min_32_characters_long
CLIENT_URL=your_frontend_url
GOOGLE_MAPS_API_KEY=your_google_maps_key
```

### 4. Deploy
- Click "Create Web Service"
- Wait for deployment (5-10 minutes)
- Note your backend URL: `https://your-app.onrender.com`

---

## Frontend Deployment (Vercel) - FREE

### 1. Prepare Frontend

Update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  }
})
```

### 2. Deploy to Vercel
1. Go to [vercel.com](https://vercel.com/)
2. Sign up with GitHub
3. Import Project → Select your repository
4. Configure:
   - Framework Preset: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

### 3. Add Environment Variables
```
VITE_API_URL=https://your-backend-url.onrender.com/api
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

### 4. Deploy
- Click "Deploy"
- Wait for deployment (2-5 minutes)
- Your site will be live at: `https://your-app.vercel.app`

---

## Alternative: Backend on Heroku

### 1. Install Heroku CLI
```bash
npm install -g heroku
```

### 2. Prepare Backend

Create `Procfile`:
```
web: node server.js
```

### 3. Deploy
```bash
cd backend
heroku login
heroku create your-app-name
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your_connection_string
heroku config:set JWT_SECRET=your_secret
heroku config:set CLIENT_URL=your_frontend_url

git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

---

## Alternative: Frontend on Netlify

### 1. Prepare Frontend

Create `netlify.toml` in frontend folder:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 2. Deploy
1. Go to [netlify.com](https://www.netlify.com/)
2. New site from Git
3. Connect repository
4. Configure:
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`
5. Add environment variables
6. Deploy

---

## Google Maps API Setup

### 1. Get API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project
3. Enable APIs:
   - Maps JavaScript API
   - Places API (optional)
   - Geocoding API (optional)

### 2. Create Credentials
1. Credentials → Create Credentials → API Key
2. Restrict API key (recommended):
   - HTTP referrers (for frontend)
   - Add your domains: `your-app.vercel.app`, `localhost:5173`

### 3. Add to Environment Variables
```bash
# Backend
GOOGLE_MAPS_API_KEY=your_key_here

# Frontend
VITE_GOOGLE_MAPS_API_KEY=your_key_here
```

---

## Post-Deployment

### 1. Test Production
- Visit your frontend URL
- Test registration and login
- Create rooms (as owner)
- Make bookings (as student)
- Check admin dashboard

### 2. Seed Admin User
```bash
# Using Render.com
# Go to your service → Shell
npm run seed

# Using Heroku
heroku run npm run seed -a your-app-name
```

### 3. Monitor Logs
```bash
# Render.com - Check logs in dashboard

# Heroku
heroku logs --tail -a your-app-name
```

### 4. Set Up Domain (Optional)
- Purchase domain from Namecheap, GoDaddy, etc.
- Configure DNS in Vercel/Netlify settings
- Add custom domain

---

## Security Best Practices

### 1. Environment Variables
- Never commit `.env` files
- Use strong, unique secrets
- Rotate secrets regularly

### 2. Database Security
- Use strong passwords
- Enable IP whitelist
- Regular backups

### 3. API Security
- Implement rate limiting (already done)
- Use HTTPS only
- Validate all inputs
- Sanitize user data

### 4. Frontend Security
- Don't expose API keys in client code
- Use environment variables
- Implement CSP headers

---

## Performance Optimization

### 1. Backend
- Enable compression (already done)
- Use database indexing (already done)
- Implement caching (Redis)
- Use CDN for images

### 2. Frontend
- Lazy load routes
- Optimize images
- Use production build
- Enable Gzip compression

---

## Monitoring & Maintenance

### 1. Error Tracking
- Set up Sentry for error monitoring
- Monitor API response times
- Track user analytics

### 2. Database Maintenance
- Regular backups
- Monitor storage usage
- Optimize queries
- Clean up old data

### 3. Updates
- Keep dependencies updated
- Monitor security vulnerabilities
- Test updates in staging first

---

## Cost Estimation

### Free Tier Limits

**Render.com (Backend):**
- 750 hours/month free
- Sleeps after 15 min inactivity
- Auto-wakes on request

**Vercel (Frontend):**
- 100 GB bandwidth/month
- Unlimited deployments
- 100 serverless functions

**MongoDB Atlas:**
- 512 MB storage
- Shared cluster
- No credit card required

**Google Maps:**
- $200 free credit/month
- ~28,000 map loads/month

### Paid Plans (if needed)

**Render:** $7/month (always on)
**Vercel:** $20/month (Pro plan)
**MongoDB Atlas:** $9/month (M10 cluster)
**Google Maps:** Pay as you go

---

## Troubleshooting Deployment

### Backend Issues

**Error: Cannot connect to MongoDB**
- Check connection string
- Verify network access in Atlas
- Check environment variables

**Error: Port already in use**
- Don't specify PORT in production
- Let platform assign port automatically

### Frontend Issues

**Error: API calls failing**
- Verify `VITE_API_URL` is correct
- Check CORS settings in backend
- Ensure backend is running

**Error: Environment variables not working**
- Prefix with `VITE_`
- Rebuild after adding variables
- Check deployment logs

---

## Rolling Back

### Render/Heroku
- Go to deployment history
- Click "Rollback" on previous version

### Vercel
- Go to deployments
- Click "..." on previous deployment
- Select "Promote to Production"

---

## Backup Strategy

### Database Backup
```bash
# Export MongoDB data
mongodump --uri="your_connection_string" --out=./backup

# Import MongoDB data
mongorestore --uri="your_connection_string" ./backup
```

### Code Backup
- Use Git branches
- Tag releases
- Keep local backups

---

## Support Resources

- **Render Docs:** https://render.com/docs
- **Vercel Docs:** https://vercel.com/docs
- **MongoDB Atlas:** https://docs.atlas.mongodb.com/
- **Heroku Docs:** https://devcenter.heroku.com/
- **Netlify Docs:** https://docs.netlify.com/

---

**Deployment Complete! 🎉**

Your app is now live and accessible worldwide!
