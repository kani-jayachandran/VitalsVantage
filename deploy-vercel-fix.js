#!/usr/bin/env node

const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔧 VitalsVantage Vercel Deployment Fixer\n');

// Step 1: Create proper vercel.json for frontend-only deployment
console.log('1. Creating frontend-only vercel.json...');

const vercelConfig = {
  "version": 2,
  "name": "vitalsvantage-frontend",
  "buildCommand": "npm run vercel-build",
  "outputDirectory": "frontend/dist",
  "installCommand": "npm install",
  "framework": null,
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "env": {
    "VITE_API_URL": "https://your-backend-url.railway.app/api",
    "VITE_APP_NAME": "VitalsVantage",
    "VITE_APP_VERSION": "1.0.0"
  }
};

fs.writeFileSync('vercel.json', JSON.stringify(vercelConfig, null, 2));
console.log('✅ Updated vercel.json for frontend-only deployment');

// Step 2: Test local build
console.log('\n2. Testing local build...');
try {
  console.log('Installing frontend dependencies...');
  execSync('cd frontend && npm install', { stdio: 'inherit' });
  
  console.log('Building frontend...');
  execSync('cd frontend && npm run build', { stdio: 'inherit' });
  
  console.log('✅ Local build successful!');
} catch (error) {
  console.log('❌ Build failed:', error.message);
  process.exit(1);
}

// Step 3: Check if dist folder exists
if (fs.existsSync('frontend/dist/index.html')) {
  console.log('✅ Build output verified - index.html exists');
} else {
  console.log('❌ Build output missing - index.html not found');
  process.exit(1);
}

console.log('\n🎉 Vercel deployment fix complete!');
console.log('\n📋 Next steps:');
console.log('1. Deploy backend to Railway: https://railway.app');
console.log('2. Update VITE_API_URL in vercel.json with your Railway backend URL');
console.log('3. Commit and push changes to GitHub');
console.log('4. Redeploy on Vercel');

console.log('\n🔧 Commands to run:');
console.log('git add .');
console.log('git commit -m "fix: Configure Vercel for frontend-only deployment"');
console.log('git push origin main');

console.log('\n🌐 Vercel Environment Variables to set:');
console.log('- VITE_API_URL: https://your-backend-url.railway.app/api');
console.log('- VITE_APP_NAME: VitalsVantage');
console.log('- VITE_APP_VERSION: 1.0.0');