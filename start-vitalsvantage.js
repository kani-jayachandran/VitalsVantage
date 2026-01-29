#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('🏥 VitalsVantage - AI Clinical Co-Pilot');
console.log('=====================================\n');

// Check if Node.js version is compatible
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 16) {
  console.error('❌ Node.js version 16 or higher is required');
  console.error(`   Current version: ${nodeVersion}`);
  console.error('   Please upgrade Node.js and try again');
  process.exit(1);
}

// Check if directories exist
const backendDir = path.join(__dirname, 'backend');
const frontendDir = path.join(__dirname, 'frontend');

if (!fs.existsSync(backendDir)) {
  console.error('❌ Backend directory not found');
  process.exit(1);
}

if (!fs.existsSync(frontendDir)) {
  console.error('❌ Frontend directory not found');
  process.exit(1);
}

console.log('🔍 Checking dependencies...');

// Function to check if node_modules exists
const checkDependencies = (dir, name) => {
  const nodeModulesPath = path.join(dir, 'node_modules');
  if (!fs.existsSync(nodeModulesPath)) {
    console.log(`📦 Installing ${name} dependencies...`);
    return false;
  }
  return true;
}

// Install dependencies if needed
const installDependencies = (dir, name) => {
  return new Promise((resolve, reject) => {
    console.log(`📦 Installing ${name} dependencies...`);
    const npm = spawn('npm', ['install'], {
      cwd: dir,
      stdio: 'pipe',
      shell: true
    });

    npm.stdout.on('data', (data) => {
      process.stdout.write(`   ${data}`);
    });

    npm.stderr.on('data', (data) => {
      process.stderr.write(`   ${data}`);
    });

    npm.on('close', (code) => {
      if (code === 0) {
        console.log(`✅ ${name} dependencies installed successfully\n`);
        resolve();
      } else {
        console.error(`❌ Failed to install ${name} dependencies`);
        reject(new Error(`npm install failed with code ${code}`));
      }
    });
  });
};

// Main startup function
const startApplication = async () => {
  try {
    // Check and install backend dependencies
    if (!checkDependencies(backendDir, 'backend')) {
      await installDependencies(backendDir, 'backend');
    } else {
      console.log('✅ Backend dependencies already installed');
    }

    // Check and install frontend dependencies
    if (!checkDependencies(frontendDir, 'frontend')) {
      await installDependencies(frontendDir, 'frontend');
    } else {
      console.log('✅ Frontend dependencies already installed');
    }

    console.log('\n🚀 Starting VitalsVantage servers...\n');

    // Start backend server
    console.log('📡 Starting backend server on port 3001...');
    const backend = spawn('npm', ['run', 'dev'], {
      cwd: backendDir,
      stdio: 'inherit',
      shell: true
    });

    // Wait a moment for backend to start
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Start frontend server
    console.log('🎨 Starting frontend server on port 5173...');
    const frontend = spawn('npm', ['run', 'dev'], {
      cwd: frontendDir,
      stdio: 'inherit',
      shell: true
    });

    // Display access information
    setTimeout(() => {
      console.log('\n' + '='.repeat(50));
      console.log('🎉 VitalsVantage is now running!');
      console.log('='.repeat(50));
      console.log('🌐 Frontend: http://localhost:5173');
      console.log('🔧 Backend:  http://localhost:3001');
      console.log('📚 API Docs: http://localhost:3001/api-docs');
      console.log('='.repeat(50));
      console.log('📋 Application Access:');
      console.log('   • Click "Access Dashboard" on the homepage');
      console.log('   • Or go directly to: http://localhost:5173/dashboard');
      console.log('='.repeat(50));
      console.log('🛑 Press Ctrl+C to stop all servers');
      console.log('');
    }, 5000);

    // Handle process termination
    const cleanup = () => {
      console.log('\n🛑 Shutting down VitalsVantage servers...');
      backend.kill('SIGTERM');
      frontend.kill('SIGTERM');
      setTimeout(() => {
        backend.kill('SIGKILL');
        frontend.kill('SIGKILL');
        process.exit(0);
      }, 5000);
    };

    process.on('SIGINT', cleanup);
    process.on('SIGTERM', cleanup);

    // Handle server exits
    backend.on('close', (code) => {
      if (code !== 0) {
        console.error(`❌ Backend server exited with code ${code}`);
      }
    });

    frontend.on('close', (code) => {
      if (code !== 0) {
        console.error(`❌ Frontend server exited with code ${code}`);
      }
    });

  } catch (error) {
    console.error('❌ Failed to start VitalsVantage:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('   1. Make sure Node.js 16+ is installed');
    console.log('   2. Check if ports 3001 and 5173 are available');
    console.log('   3. Try running: npm install in both backend and frontend directories');
    console.log('   4. Check the README.md for detailed setup instructions');
    process.exit(1);
  }
};

// Run the application
startApplication();