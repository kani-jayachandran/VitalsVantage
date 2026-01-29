const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/admin/metrics:
 *   get:
 *     summary: Get system metrics
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: System metrics retrieved successfully
 */
router.get('/metrics', (req, res) => {
  try {
    const sampleMetrics = {
      overview: {
        totalUsers: 15,
        totalPatients: 42,
        totalAnalyses: 38,
        recentUploads: 7
      },
      analysisStats: {
        completed: 32,
        processing: 4,
        pending: 2,
        failed: 0
      },
      userStats: {
        doctor: 12,
        admin: 3
      },
      trends: {
        dailyUploads: [
          { _id: '2024-01-25', count: 3 },
          { _id: '2024-01-26', count: 5 },
          { _id: '2024-01-27', count: 2 },
          { _id: '2024-01-28', count: 4 },
          { _id: '2024-01-29', count: 7 }
        ],
        riskDistribution: {
          low: 18,
          medium: 15,
          high: 4,
          critical: 1
        }
      }
    };

    res.json(sampleMetrics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Get user list
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: User list retrieved successfully
 */
router.get('/users', (req, res) => {
  try {
    const sampleUsers = [
      {
        _id: 'test-doctor-1',
        email: 'doctor@vitalsvantage.com',
        firstName: 'Sarah',
        lastName: 'Johnson',
        role: 'doctor',
        department: 'Emergency Medicine',
        isActive: true,
        createdAt: new Date('2024-01-01')
      },
      {
        _id: 'test-admin-1',
        email: 'admin@vitalsvantage.com',
        firstName: 'Michael',
        lastName: 'Chen',
        role: 'admin',
        department: 'IT Administration',
        isActive: true,
        createdAt: new Date('2024-01-01')
      }
    ];

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    res.json({
      users: sampleUsers,
      pagination: {
        page,
        limit,
        total: sampleUsers.length,
        pages: Math.ceil(sampleUsers.length / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;