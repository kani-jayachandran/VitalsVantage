
# 🚀 Deployment Checklist

## Before Deploying:
- [ ] Generate secure JWT_SECRET using: node generate-jwt-secret.js
- [ ] Verify .gitignore excludes sensitive files
- [ ] Test application locally
- [ ] Commit all changes to git

## After Deploying:
- [ ] Set JWT_SECRET environment variable on platform
- [ ] Set CORS_ORIGIN to match frontend domain
- [ ] Test health endpoint: /api/health
- [ ] Test authentication: /api/auth/login
- [ ] Verify all features work

## Platform-Specific:
- [ ] Heroku: Set config vars in dashboard or CLI
- [ ] Vercel: Set environment variables in dashboard
- [ ] Railway: Set variables in Variables tab
- [ ] Others: See ENVIRONMENT_SETUP_GUIDE.md

## Security Check:
- [ ] JWT_SECRET is secure (64+ characters)
- [ ] No sensitive data in repository
- [ ] HTTPS enabled in production
- [ ] CORS properly configured
