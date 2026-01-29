#!/usr/bin/env node

const fs = require('fs');

console.log('🔧 VitalsVantage Deployment Issue Fixer\n');

const fixes = [];

// Check and fix vercel.json JWT_SECRET issue
function fixVercelConfig() {
  try {
    const vercelConfig = fs.readFileSync('vercel.json', 'utf8');
    
    if (vercelConfig.includes('@jwt_secret')) {
      console.log('🔍 Found JWT_SECRET reference issue in vercel.json');
      
      const fixedConfig = vercelConfig.replace('"JWT_SECRET": "@jwt_secret",', '');
      fs.writeFileSync('vercel.json', fixedConfig);
      
      fixes.push('✅ Removed JWT_SECRET reference from vercel.json');
      fixes.push('⚠️  Remember to set JWT_SECRET manually in Vercel dashboard');
    }
  } catch (error) {
    // vercel.json doesn't exist or can't be read
  }
}

// Check for common environment variable issues
function checkEnvFiles() {
  const envFiles = [
    'backend/.env',
    'frontend/.env',
    'backend/.env.production',
    'frontend/.env.production'
  ];
  
  const existingEnvFiles = envFiles.filter(file => fs.existsSync(file));
  
  if (existingEnvFiles.length > 0) {
    fixes.push('⚠️  Environment files found - ensure they\'re in .gitignore');
    fixes.push('📋 Files found: ' + existingEnvFiles.join(', '));
  } else {
    fixes.push('✅ No environment files found in repository (good!)');
  }
}

// Check .gitignore for proper exclusions
function checkGitignore() {
  try {
    const gitignore = fs.readFileSync('.gitignore', 'utf8');
    
    const requiredEntries = ['.env', 'node_modules/', 'dist/', 'build/'];
    const missing = requiredEntries.filter(entry => !gitignore.includes(entry));
    
    if (missing.length === 0) {
      fixes.push('✅ .gitignore properly configured');
    } else {
      fixes.push('❌ Missing .gitignore entries: ' + missing.join(', '));
    }
  } catch (error) {
    fixes.push('❌ .gitignore file not found');
  }
}

// Generate deployment checklist
function generateChecklist() {
  const checklist = `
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
`;

  fs.writeFileSync('DEPLOYMENT_CHECKLIST_QUICK.md', checklist);
  fixes.push('✅ Generated quick deployment checklist');
}

// Run all fixes
function runFixes() {
  console.log('🔍 Checking for common deployment issues...\n');
  
  fixVercelConfig();
  checkEnvFiles();
  checkGitignore();
  generateChecklist();
  
  console.log('📋 Fix Results:\n');
  fixes.forEach(fix => console.log(fix));
  
  console.log('\n🎯 Next Steps:');
  console.log('1. Generate JWT secret: node generate-jwt-secret.js');
  console.log('2. Set environment variables on your platform');
  console.log('3. Deploy your application');
  console.log('4. Test using the health check endpoint');
  
  console.log('\n📖 For detailed help:');
  console.log('- Environment setup: ENVIRONMENT_SETUP_GUIDE.md');
  console.log('- Full deployment guide: GITHUB_DEPLOYMENT_GUIDE.md');
  console.log('- Quick checklist: DEPLOYMENT_CHECKLIST_QUICK.md');
}

// Run the fixer
runFixes();