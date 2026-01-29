#!/usr/bin/env node

const crypto = require('crypto');

console.log('🔐 JWT Secret Generator for VitalsVantage\n');

// Generate a secure random JWT secret
const jwtSecret = crypto.randomBytes(64).toString('hex');

console.log('✅ Generated secure JWT secret:');
console.log('━'.repeat(80));
console.log(jwtSecret);
console.log('━'.repeat(80));

console.log('\n📋 How to use this secret:');
console.log('\n1. Copy the secret above');
console.log('2. Set it as JWT_SECRET environment variable on your deployment platform');
console.log('3. Never commit this secret to version control');
console.log('4. Use a different secret for each environment (dev, staging, prod)');

console.log('\n🌐 Platform-specific setup:');
console.log('\n📦 Heroku:');
console.log(`heroku config:set JWT_SECRET="${jwtSecret}"`);

console.log('\n⚡ Vercel:');
console.log('Set in Vercel Dashboard → Settings → Environment Variables');

console.log('\n🚂 Railway:');
console.log('Set in Railway Dashboard → Variables tab');

console.log('\n🔒 Security reminder:');
console.log('- Keep this secret secure and private');
console.log('- Generate a new secret for each deployment');
console.log('- Never share or expose this secret');

console.log('\n📖 For detailed setup instructions, see: ENVIRONMENT_SETUP_GUIDE.md');