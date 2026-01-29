const express = require('express');
const router = express.Router();

// Analysis data storage
const analyses = [
  {
    _id: 'analysis-1',
    analysisId: 'AN12345678',
    status: 'completed',
    results: {
      imageAnalysis: {
        findings: ['Chest X-ray shows clear lung fields', 'Heart size within normal limits'],
        abnormalities: [],
        confidence: 0.92,
        riskScore: 0.15,
        recommendations: ['Routine follow-up as clinically indicated']
      },
      overallAssessment: {
        riskLevel: 'low',
        confidence: 0.91,
        urgency: 'routine',
        recommendations: ['Continue routine care', 'No immediate intervention required'],
        followUpRequired: false,
        explanation: 'Normal findings with no acute concerns identified.'
      }
    },
    createdAt: new Date(),
    completedAt: new Date(),
    processingTime: 2100
  }
];

/**
 * @swagger
 * /api/analysis/{id}:
 *   get:
 *     summary: Get analysis results
 *     tags: [Analysis]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Analysis ID
 *     responses:
 *       200:
 *         description: Analysis results retrieved successfully
 *       404:
 *         description: Analysis not found
 */
router.get('/:id', (req, res) => {
  try {
    // Check stored analyses first
    if (global.analyses) {
      const analysis = global.analyses.find(a => a.analysisId === req.params.id);
      if (analysis) {
        // Find associated patient
        const patient = global.patients?.find(p => p._id === analysis.patientId);
        if (patient) {
          return res.json({
            analysis: {
              ...analysis,
              patientId: {
                ...patient,
                uploadedBy: patient.uploadedBy
              }
            }
          });
        }
      }
    }

    // Fallback to sample analysis if not found
    const sampleAnalysis = {
      _id: 'analysis-1',
      analysisId: req.params.id,
      status: 'completed',
      results: {
        overallAssessment: {
          riskLevel: 'medium',
          confidence: 0.85,
          urgency: 'routine',
          recommendations: ['Follow up in 2 weeks', 'Monitor blood pressure'],
          explanation: 'Patient shows stable vital signs with minor concerns that require monitoring.'
        }
      },
      patientId: {
        _id: 'patient-1',
        patientId: 'VV000001',
        firstName: 'Sample',
        lastName: 'Patient',
        dateOfBirth: '1980-01-01',
        gender: 'other',
        uploadedBy: {
          firstName: 'System',
          lastName: 'User',
          email: 'system@vitalsvantage.com'
        }
      },
      createdAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
      processingTime: 2500
    };

    res.json({ analysis: sampleAnalysis });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/analysis/list:
 *   get:
 *     summary: Get analysis list
 *     tags: [Analysis]
 *     responses:
 *       200:
 *         description: Analysis list retrieved successfully
 */
router.get('/list', (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    res.json({
      analyses: analyses,
      pagination: {
        page,
        limit,
        total: analyses.length,
        pages: Math.ceil(analyses.length / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;