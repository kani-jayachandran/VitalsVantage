const jwt = require('jsonwebtoken');

// Test users - hardcoded for testing purposes
const testUsers = [
  {
    _id: 'test-doctor-1',
    email: 'doctor@vitalsvantage.com',
    password: 'doctor123', // In real app, this would be hashed
    firstName: 'Sarah',
    lastName: 'Johnson',
    role: 'doctor',
    department: 'Emergency Medicine',
    licenseNumber: 'MD123456',
    isActive: true,
    createdAt: new Date('2024-01-01')
  },
  {
    _id: 'test-admin-1',
    email: 'admin@vitalsvantage.com',
    password: 'admin123',
    firstName: 'Michael',
    lastName: 'Chen',
    role: 'admin',
    department: 'IT Administration',
    isActive: true,
    createdAt: new Date('2024-01-01')
  },
  {
    _id: 'test-doctor-2',
    email: 'dr.smith@vitalsvantage.com',
    password: 'doctor123',
    firstName: 'Robert',
    lastName: 'Smith',
    role: 'doctor',
    department: 'Cardiology',
    licenseNumber: 'MD789012',
    isActive: true,
    createdAt: new Date('2024-01-01')
  }
];

const testLogin = (email, password) => {
  const user = testUsers.find(u => u.email === email && u.password === password);
  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  return null;
};

const testRegister = (userData) => {
  // Check if user already exists
  const existingUser = testUsers.find(u => u.email === userData.email);
  if (existingUser) {
    throw new Error('User already exists');
  }

  // Create new test user
  const newUser = {
    _id: `test-user-${Date.now()}`,
    email: userData.email,
    password: userData.password,
    firstName: userData.firstName,
    lastName: userData.lastName,
    role: userData.role || 'doctor',
    department: userData.department,
    licenseNumber: userData.licenseNumber,
    isActive: true,
    createdAt: new Date()
  };

  testUsers.push(newUser);
  const { password: _, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
};

const getTestUserById = (userId) => {
  const user = testUsers.find(u => u._id === userId);
  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  return null;
};

const getAllTestUsers = () => {
  return testUsers.map(user => {
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  });
};

module.exports = {
  testLogin,
  testRegister,
  getTestUserById,
  getAllTestUsers,
  testUsers
};