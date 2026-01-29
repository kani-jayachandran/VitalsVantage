const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');

const router = express.Router();

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: User login
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').exists()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Test credentials
    const testUsers = [
      {
        _id: 'test-doctor-1',
        email: 'doctor@vitalsvantage.com',
        password: 'doctor123',
        firstName: 'Sarah',
        lastName: 'Johnson',
        role: 'doctor',
        department: 'Emergency Medicine',
        licenseNumber: 'MD123456',
        isActive: true
      },
      {
        _id: 'test-admin-1',
        email: 'admin@vitalsvantage.com',
        password: 'admin123',
        firstName: 'Michael',
        lastName: 'Chen',
        role: 'admin',
        department: 'IT Administration',
        isActive: true
      }
    ];

    // Find test user
    const user = testUsers.find(u => u.email === email && u.password === password);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, test: true },
      process.env.JWT_SECRET || 'vitalsvantage-secret-key',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    // Remove password from response
    const { password: _, ...userResponse } = user;

    res.json({
      message: 'Login successful',
      token,
      user: userResponse,
      test: true
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/auth/profile:
 *   get:
 *     summary: Get user profile
 *     tags: [Authentication]
 *     responses:
 *       200:
 *         description: User profile retrieved
 */
router.get('/profile', (req, res) => {
  // For testing, return a default user
  const testUser = {
    _id: 'test-user',
    email: 'test@vitalsvantage.com',
    firstName: 'Test',
    lastName: 'User',
    role: 'doctor',
    department: 'Test Department',
    isActive: true
  };
  
  res.json({ user: testUser });
});

module.exports = router;