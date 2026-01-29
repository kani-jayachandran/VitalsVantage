# 🚀 GitHub Deployment Guide for VitalsVantage

## 📋 Pre-Deployment Checklist

### ✅ Files Ready for GitHub
- ✅ Comprehensive `.gitignore` created
- ✅ Environment files excluded (`.env` files)
- ✅ Node modules excluded
- ✅ Build outputs excluded
- ✅ Sensitive data protected
- ✅ GitHub Actions workflow created
- ✅ Platform-specific config files added

### 🔒 Security Check
**IMPORTANT**: The following files are automatically excluded by `.gitignore`:
- `backend/.env` (contains JWT secrets)
- `frontend/.env` (contains API URLs)
- `backend/.env.production`
- `frontend/.env.production`
- `node_modules/` directories
- Build outputs (`dist/`, `build/`)

## 🌐 Step-by-Step GitHub Deployment

### 1. Initialize Git Repository
```bash
# Initialize git (if not already done)
git init

# Add all files (respecting .gitignore)
git add .

# Check what will be committed (verify no sensitive files)
git status

# Commit initial version
git commit -m "Initial commit: VitalsVantage healthcare platform"
```

### 2. Create GitHub Repository
```bash
# Create repository on GitHub (via web interface or CLI)
gh repo create vitalsvantage --public --description "AI-Powered Healthcare Platform"

# Or use the web interface at github.com/new
```

### 3. Push to GitHub
```bash
# Add remote origin
git remote add origin https://github.com/yourusername/vitalsvantage.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 🚀 Deployment Platform Options

### Option 1: Heroku Deployment

#### Quick Deploy Button
Add this to your GitHub README:
```markdown
[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/yourusername/vitalsvantage)
```

#### Manual Heroku Deploy
```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=$(openssl rand -base64 32)
heroku config:set JWT_EXPIRES_IN=7d
heroku config:set PRODUCTION_MODE=true

# Deploy
git push heroku main

# Open app
heroku open
```

### Option 2: Vercel Deployment

#### Quick Deploy Button
```markdown
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/vitalsvantage)
```

#### Manual Vercel Deploy
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod

# Set environment variables in Vercel dashboard
```

### Option 3: Railway Deployment

#### Quick Deploy Button
```markdown
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template?template=https://github.com/yourusername/vitalsvantage)
```

### Option 4: DigitalOcean App Platform

1. Connect your GitHub repository
2. Configure build settings:
   - **Backend**: Node.js, build command: `cd backend && npm install`
   - **Frontend**: Static Site, build command: `cd frontend && npm run build`
3. Set environment variables
4. Deploy

### Option 5: AWS Amplify

1. Connect GitHub repository
2. Configure build settings using `amplify.yml`
3. Set environment variables
4. Deploy

## ⚙️ Environment Variables Setup

**IMPORTANT**: The JWT_SECRET must be set manually on each platform for security.

### Quick Setup Guide
See `ENVIRONMENT_SETUP_GUIDE.md` for detailed platform-specific instructions.

### Required Environment Variables

#### Backend Variables
```env
NODE_ENV=production
PORT=3001
JWT_SECRET=your-super-secure-jwt-secret-key  # Generate this securely!
JWT_EXPIRES_IN=7d
PRODUCTION_MODE=true
CORS_ORIGIN=https://your-frontend-domain.com
```

#### Frontend Variables
```env
VITE_API_URL=https://your-backend-domain.com/api
VITE_APP_NAME=VitalsVantage
VITE_APP_VERSION=1.0.0
```

### Generate Secure JWT Secret
```bash
# Use Node.js to generate a secure random string
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Platform-Specific Setup

#### Heroku
```bash
heroku config:set JWT_SECRET=$(openssl rand -base64 32)
heroku config:set CORS_ORIGIN=https://your-app.herokuapp.com
```

#### Vercel
Set in Vercel Dashboard → Settings → Environment Variables

#### Railway
Set in Railway Dashboard → Variables tab

## 🔄 GitHub Actions CI/CD

The included `.github/workflows/deploy.yml` provides:
- ✅ Automated testing on push
- ✅ Multi-node version testing
- ✅ Automatic deployment on main branch
- ✅ Build verification

### Customize GitHub Actions
Edit `.github/workflows/deploy.yml` to add your deployment steps:

```yaml
# Example: Add Heroku deployment
- name: Deploy to Heroku
  uses: akhileshns/heroku-deploy@v3.12.12
  with:
    heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
    heroku_app_name: "your-app-name"
    heroku_email: "your-email@example.com"
```

## 📊 Monitoring & Health Checks

### Health Check Endpoints
- **Backend Health**: `https://your-domain.com/api/health`
- **API Documentation**: `https://your-domain.com/api-docs`

### Expected Response
```json
{
  "status": "OK",
  "timestamp": "2026-01-29T17:00:00.000Z",
  "version": "1.0.0",
  "mode": "production"
}
```

## 🐛 Troubleshooting

### Common Issues

#### 1. Environment Variables Not Set
**Error**: `JWT_SECRET is not defined`
**Solution**: Set environment variables in your deployment platform

#### 2. CORS Errors
**Error**: `Access to fetch at 'api-url' from origin 'frontend-url' has been blocked by CORS`
**Solution**: Update `CORS_ORIGIN` environment variable

#### 3. Build Failures
**Error**: `Module not found` or `Build failed`
**Solution**: Ensure all dependencies are in `package.json`, not just `devDependencies`

#### 4. Port Issues
**Error**: `Port already in use`
**Solution**: Use `process.env.PORT` in production (already configured)

### Debug Commands
```bash
# Check deployment logs
heroku logs --tail  # Heroku
vercel logs         # Vercel

# Test API locally
curl https://your-domain.com/api/health

# Test authentication
curl -X POST https://your-domain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"doctor@vitalsvantage.com","password":"doctor123"}'
```

## 🔐 Security Best Practices

### ✅ Implemented Security Measures
- Environment variables for secrets
- JWT authentication
- CORS protection
- Rate limiting
- Helmet security headers
- Input validation

### 🚨 Security Checklist
- [ ] Change default JWT secret
- [ ] Use HTTPS in production
- [ ] Set secure CORS origins
- [ ] Enable rate limiting
- [ ] Regular dependency updates
- [ ] Monitor for vulnerabilities

## 📈 Performance Optimization

### ✅ Implemented Optimizations
- Compression middleware
- Static file optimization
- Build optimization with Vite
- Caching headers
- Graceful shutdown handling

## 🎯 Post-Deployment Steps

1. **Test all endpoints**
2. **Verify authentication**
3. **Test file upload**
4. **Check analysis functionality**
5. **Test export features**
6. **Monitor performance**
7. **Set up monitoring/alerts**

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review deployment platform documentation
3. Check GitHub Actions logs
4. Create an issue in the repository

---

**🎉 Your VitalsVantage platform is now ready for GitHub deployment!**