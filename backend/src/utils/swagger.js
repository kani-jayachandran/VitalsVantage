const setupSwagger = (app) => {
  // Simple API docs endpoint
  app.get('/api-docs', (req, res) => {
    res.json({
      info: {
        title: 'VitalsVantage API',
        version: '1.0.0',
        description: 'API for VitalsVantage Healthcare Platform'
      },
      endpoints: {
        'POST /api/auth/login': 'User login',
        'GET /api/auth/profile': 'Get user profile',
        'GET /api/patient/list': 'Get patient list',
        'POST /api/patient/upload': 'Upload patient data',
        'GET /api/analysis/list': 'Get analysis list',
        'GET /api/admin/metrics': 'Get system metrics'
      }
    });
  });
};

module.exports = { setupSwagger };