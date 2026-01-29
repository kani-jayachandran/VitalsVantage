# 🔐 Environment Variables Setup Guide

## 🚨 Important: JWT_SECRET Configuration

The `JWT_SECRET` environment variable **must be set manually** on each deployment platform for security reasons. This guide shows you how to set it up correctly.

## 🔑 Generate a Secure JWT Secret

First, generate a secure JWT secret using one of these methods:

### Method 1: Online Generator
```bash
# Use Node.js to generate a secure random string
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Method 2: OpenSSL (Linux/Mac)
```bash
openssl rand -base64 64
```

### Method 3: PowerShell (Windows)
```powershell
[System.Web.Security.Membership]::GeneratePassword(64, 0)
```

### Method 4: Manual Generation
Use any secure password generator to create a 64+ character random string.

**Example secure JWT secret:**
```
a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g3h4i5j6k7l8m9n0
```

## 🌐 Platform-Specific Setup

### 1. Heroku Deployment

#### Option A: Heroku CLI
```bash
# Login to Heroku
heroku login

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET="your-generated-jwt-secret-here"
heroku config:set JWT_EXPIRES_IN=7d
heroku config:set PRODUCTION_MODE=true
heroku config:set CORS_ORIGIN="https://your-app-name.herokuapp.com"

# Verify settings
heroku config
```

#### Option B: Heroku Dashboard
1. Go to your app dashboard on heroku.com
2. Click "Settings" tab
3. Click "Reveal Config Vars"
4. Add these variables:
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = `your-generated-jwt-secret-here`
   - `JWT_EXPIRES_IN` = `7d`
   - `PRODUCTION_MODE` = `true`
   - `CORS_ORIGIN` = `https://your-app-name.herokuapp.com`

### 2. Vercel Deployment

#### Option A: Vercel CLI
```bash
# Login to Vercel
vercel login

# Set environment variables
vercel env add NODE_ENV production
vercel env add JWT_SECRET "your-generated-jwt-secret-here"
vercel env add JWT_EXPIRES_IN 7d
vercel env add PRODUCTION_MODE true
vercel env add CORS_ORIGIN "https://your-app-name.vercel.app"
```

#### Option B: Vercel Dashboard
1. Go to your project dashboard on vercel.com
2. Click "Settings" tab
3. Click "Environment Variables"
4. Add these variables for **Production** environment:
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = `your-generated-jwt-secret-here`
   - `JWT_EXPIRES_IN` = `7d`
   - `PRODUCTION_MODE` = `true`
   - `CORS_ORIGIN` = `https://your-app-name.vercel.app`

### 3. Railway Deployment

#### Railway Dashboard
1. Go to your project on railway.app
2. Click on your backend service
3. Go to "Variables" tab
4. Add these variables:
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = `your-generated-jwt-secret-here`
   - `JWT_EXPIRES_IN` = `7d`
   - `PRODUCTION_MODE` = `true`
   - `CORS_ORIGIN` = `${{RAILWAY_STATIC_URL}}`

### 4. DigitalOcean App Platform

#### DigitalOcean Dashboard
1. Go to your app in the DigitalOcean control panel
2. Click "Settings" tab
3. Scroll to "App-Level Environment Variables"
4. Add these variables:
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = `your-generated-jwt-secret-here`
   - `JWT_EXPIRES_IN` = `7d`
   - `PRODUCTION_MODE` = `true`
   - `CORS_ORIGIN` = `https://your-app-name.ondigitalocean.app`

### 5. AWS Amplify

#### AWS Amplify Console
1. Go to your app in AWS Amplify console
2. Click "Environment variables" in the left sidebar
3. Add these variables:
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = `your-generated-jwt-secret-here`
   - `JWT_EXPIRES_IN` = `7d`
   - `PRODUCTION_MODE` = `true`
   - `CORS_ORIGIN` = `https://your-branch-name.your-app-id.amplifyapp.com`

### 6. Netlify (Backend on separate service)

Since Netlify is primarily for static sites, you'll need to deploy your backend elsewhere and set the frontend environment variables:

#### Netlify Dashboard
1. Go to your site dashboard on netlify.com
2. Click "Site settings"
3. Click "Environment variables"
4. Add these variables:
   - `VITE_API_URL` = `https://your-backend-domain.com/api`
   - `VITE_APP_NAME` = `VitalsVantage`
   - `VITE_APP_VERSION` = `1.0.0`

## 🔧 Frontend Environment Variables

For the frontend, you'll also need to set these variables:

### All Platforms (Frontend)
- `VITE_API_URL` = `https://your-backend-domain.com/api`
- `VITE_APP_NAME` = `VitalsVantage`
- `VITE_APP_VERSION` = `1.0.0`

## 🧪 Testing Environment Variables

After setting up environment variables, test them:

### 1. Health Check
```bash
curl https://your-app-domain.com/api/health
```

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2026-01-29T...",
  "version": "1.0.0",
  "mode": "production"
}
```

### 2. Authentication Test
```bash
curl -X POST https://your-app-domain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"doctor@vitalsvantage.com","password":"doctor123"}'
```

Expected response:
```json
{
  "message": "Login successful",
  "token": "eyJ...",
  "user": {...}
}
```

## 🚨 Security Best Practices

### ✅ DO:
- Use a unique, randomly generated JWT secret for each environment
- Keep JWT secrets at least 64 characters long
- Use different secrets for development, staging, and production
- Rotate JWT secrets periodically
- Store secrets securely in platform environment variables

### ❌ DON'T:
- Use simple or predictable JWT secrets
- Commit JWT secrets to version control
- Share JWT secrets between environments
- Use the same secret across multiple applications
- Store secrets in code or configuration files

## 🔄 Updating Environment Variables

If you need to update environment variables:

1. **Update on your platform** (Heroku, Vercel, etc.)
2. **Redeploy your application** (some platforms auto-redeploy)
3. **Test the changes** using the health check endpoint

## 🐛 Troubleshooting

### Common Issues:

#### 1. "JWT_SECRET is not defined"
**Solution**: Ensure JWT_SECRET is set in your platform's environment variables

#### 2. "Invalid JWT token"
**Solution**: Check that JWT_SECRET matches between deployments

#### 3. "CORS error"
**Solution**: Verify CORS_ORIGIN matches your frontend domain exactly

#### 4. "Environment variable not found"
**Solution**: Check variable names are exact (case-sensitive)

### Debug Commands:
```bash
# Check if environment variables are loaded (don't log JWT_SECRET!)
curl https://your-app-domain.com/api/health

# Test authentication
curl -X POST https://your-app-domain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"doctor@vitalsvantage.com","password":"doctor123"}'
```

## 📋 Environment Variables Checklist

### Backend Variables:
- [ ] `NODE_ENV` = `production`
- [ ] `JWT_SECRET` = `your-secure-64-char-secret`
- [ ] `JWT_EXPIRES_IN` = `7d`
- [ ] `PRODUCTION_MODE` = `true`
- [ ] `CORS_ORIGIN` = `https://your-frontend-domain.com`
- [ ] `PORT` = `3001` (or platform default)

### Frontend Variables:
- [ ] `VITE_API_URL` = `https://your-backend-domain.com/api`
- [ ] `VITE_APP_NAME` = `VitalsVantage`
- [ ] `VITE_APP_VERSION` = `1.0.0`

---

**🔐 Your environment variables are now properly configured for secure deployment!**