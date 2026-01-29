#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 VitalsVantage Deployment Readiness Check\n');

const checks = [];

// Check if .gitignore exists and has required entries
function checkGitignore() {
  try {
    const gitignore = fs.readFileSync('.gitignore', 'utf8');
    const requiredEntries = [
      'node_modules/',
      '.env',
      'backend/.env',
      'frontend/.env',
      'dist/',
      'build/',
      '*.log'
    ];
    
    const missing = requiredEntries.filter(entry => !gitignore.includes(entry));
    
    if (missing.length === 0) {
      checks.push({ name: '.gitignore configuration', status: '✅', message: 'All required entries present' });
    } else {
      checks.push({ name: '.gitignore configuration', status: '❌', message: `Missing: ${missing.join(', ')}` });
    }
  } catch (error) {
    checks.push({ name: '.gitignore configuration', status: '❌', message: '.gitignore file not found' });
  }
}

// Check if sensitive files are properly excluded
function checkSensitiveFiles() {
  const sensitiveFiles = [
    'backend/.env',
    'frontend/.env',
    'backend/.env.production',
    'frontend/.env.production'
  ];
  
  const existingFiles = sensitiveFiles.filter(file => fs.existsSync(file));
  
  if (existingFiles.length > 0) {
    checks.push({ 
      name: 'Sensitive files check', 
      status: '⚠️', 
      message: `Found sensitive files: ${existingFiles.join(', ')} - Ensure they're in .gitignore` 
    });
  } else {
    checks.push({ name: 'Sensitive files check', status: '✅', message: 'No sensitive files found in repository' });
  }
}

// Check package.json files
function checkPackageJson() {
  const backendPackage = 'backend/package.json';
  const frontendPackage = 'frontend/package.json';
  
  let backendOk = false;
  let frontendOk = false;
  
  try {
    const backend = JSON.parse(fs.readFileSync(backendPackage, 'utf8'));
    if (backend.scripts && backend.scripts.start && backend.dependencies) {
      backendOk = true;
    }
  } catch (error) {
    // Backend package.json issue
  }
  
  try {
    const frontend = JSON.parse(fs.readFileSync(frontendPackage, 'utf8'));
    if (frontend.scripts && frontend.scripts.build && frontend.dependencies) {
      frontendOk = true;
    }
  } catch (error) {
    // Frontend package.json issue
  }
  
  if (backendOk && frontendOk) {
    checks.push({ name: 'package.json files', status: '✅', message: 'Both backend and frontend configured correctly' });
  } else {
    const issues = [];
    if (!backendOk) issues.push('backend');
    if (!frontendOk) issues.push('frontend');
    checks.push({ name: 'package.json files', status: '❌', message: `Issues with: ${issues.join(', ')}` });
  }
}

// Check deployment configuration files
function checkDeploymentFiles() {
  const deploymentFiles = [
    { file: 'Procfile', required: false, platform: 'Heroku' },
    { file: 'vercel.json', required: false, platform: 'Vercel' },
    { file: 'railway.toml', required: false, platform: 'Railway' },
    { file: 'app.json', required: false, platform: 'Heroku' },
    { file: 'docker-compose.yml', required: false, platform: 'Docker' }
  ];
  
  const existing = deploymentFiles.filter(({ file }) => fs.existsSync(file));
  
  if (existing.length > 0) {
    const platforms = existing.map(({ platform }) => platform).join(', ');
    checks.push({ 
      name: 'Deployment configurations', 
      status: '✅', 
      message: `Ready for: ${platforms}` 
    });
  } else {
    checks.push({ 
      name: 'Deployment configurations', 
      status: '⚠️', 
      message: 'No platform-specific configs found (manual setup required)' 
    });
  }
}

// Check GitHub Actions
function checkGitHubActions() {
  const workflowFile = '.github/workflows/deploy.yml';
  
  if (fs.existsSync(workflowFile)) {
    checks.push({ name: 'GitHub Actions', status: '✅', message: 'CI/CD workflow configured' });
  } else {
    checks.push({ name: 'GitHub Actions', status: '⚠️', message: 'No CI/CD workflow found' });
  }
}

// Check for node_modules (should not exist in repo)
function checkNodeModules() {
  const backendNodeModules = 'backend/node_modules';
  const frontendNodeModules = 'frontend/node_modules';
  
  const hasBackend = fs.existsSync(backendNodeModules);
  const hasFrontend = fs.existsSync(frontendNodeModules);
  
  if (!hasBackend && !hasFrontend) {
    checks.push({ name: 'node_modules exclusion', status: '✅', message: 'No node_modules in repository' });
  } else {
    const found = [];
    if (hasBackend) found.push('backend');
    if (hasFrontend) found.push('frontend');
    checks.push({ 
      name: 'node_modules exclusion', 
      status: '❌', 
      message: `Found node_modules in: ${found.join(', ')} - Should be in .gitignore` 
    });
  }
}

// Check README files
function checkReadme() {
  const readmeFiles = ['README.md', 'README_GITHUB.md'];
  const existing = readmeFiles.filter(file => fs.existsSync(file));
  
  if (existing.length > 0) {
    checks.push({ name: 'Documentation', status: '✅', message: `Found: ${existing.join(', ')}` });
  } else {
    checks.push({ name: 'Documentation', status: '⚠️', message: 'No README files found' });
  }
}

// Run all checks
function runChecks() {
  checkGitignore();
  checkSensitiveFiles();
  checkPackageJson();
  checkDeploymentFiles();
  checkGitHubActions();
  checkNodeModules();
  checkReadme();
  
  // Display results
  console.log('📋 Deployment Readiness Results:\n');
  
  checks.forEach(check => {
    console.log(`${check.status} ${check.name}: ${check.message}`);
  });
  
  const passed = checks.filter(check => check.status === '✅').length;
  const warnings = checks.filter(check => check.status === '⚠️').length;
  const failed = checks.filter(check => check.status === '❌').length;
  
  console.log('\n📊 Summary:');
  console.log(`✅ Passed: ${passed}`);
  console.log(`⚠️ Warnings: ${warnings}`);
  console.log(`❌ Failed: ${failed}`);
  
  if (failed === 0) {
    console.log('\n🎉 Your project is ready for GitHub deployment!');
    console.log('\n📋 Next steps:');
    console.log('1. git add .');
    console.log('2. git commit -m "Initial commit: VitalsVantage platform"');
    console.log('3. git remote add origin https://github.com/yourusername/vitalsvantage.git');
    console.log('4. git push -u origin main');
    console.log('\n📖 See GITHUB_DEPLOYMENT_GUIDE.md for detailed instructions');
  } else {
    console.log('\n🚨 Please fix the failed checks before deploying to GitHub');
  }
}

// Run the verification
runChecks();