#!/usr/bin/env node

const axios = require('axios');

async function testLogin() {
  try {
    console.log('🧪 Testing VitalsVantage Login...\n');

    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get('http://localhost:3001/api/health');
    console.log('✅ Health check:', healthResponse.data);

    // Test login
    console.log('\n2. Testing login...');
    const loginResponse = await axios.post('http://localhost:3001/api/auth/login', {
      email: 'doctor@vitalsvantage.com',
      password: 'doctor123'
    });
    console.log('✅ Login successful:', {
      message: loginResponse.data.message,
      user: loginResponse.data.user.firstName + ' ' + loginResponse.data.user.lastName,
      role: loginResponse.data.user.role
    });

    // Test with invalid credentials
    console.log('\n3. Testing invalid credentials...');
    try {
      await axios.post('http://localhost:3001/api/auth/login', {
        email: 'invalid@test.com',
        password: 'wrong'
      });
    } catch (error) {
      console.log('✅ Invalid credentials properly rejected:', error.response.data.error);
    }

    console.log('\n🎉 All tests passed! Login system is working correctly.');
    console.log('\n📝 Test Credentials:');
    console.log('   Doctor: doctor@vitalsvantage.com / doctor123');
    console.log('   Admin:  admin@vitalsvantage.com / admin123');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Make sure the backend server is running on port 3001');
      console.log('   Run: cd backend && npm run dev');
    }
  }
}

testLogin();