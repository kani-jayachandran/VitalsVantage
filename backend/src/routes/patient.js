const express = require('express');
const router = express.Router();

// Patient data storage
const patients = [
  {
    _id: 'patient-1',
    patientId: 'VV000001',
    firstName: 'John',
    lastName: 'Doe',
    dateOfBirth: new Date('1975-03-15'),
    gender: 'male',
    status: 'analyzed',
    priority: 'medium',
    createdAt: new Date(),
    uploadedBy: {
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'doctor@vitalsvantage.com'
    }
  },
  {
    _id: 'patient-2',
    patientId: 'VV000002',
    firstName: 'Jane',
    lastName: 'Smith',
    dateOfBirth: new Date('1982-07-22'),
    gender: 'female',
    status: 'processing',
    priority: 'low',
    createdAt: new Date(),
    uploadedBy: {
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'doctor@vitalsvantage.com'
    }
  }
];

/**
 * @swagger
 * /api/patient/list:
 *   get:
 *     summary: Get patient list
 *     tags: [Patient]
 *     responses:
 *       200:
 *         description: Patient list retrieved successfully
 */
router.get('/list', (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    // Get stored patients or use default data
    let patients = global.patients || [
      {
        _id: 'patient-1',
        patientId: 'VV000001',
        firstName: 'John',
        lastName: 'Doe',
        dateOfBirth: new Date('1975-03-15'),
        gender: 'male',
        status: 'analyzed',
        priority: 'medium',
        createdAt: new Date(),
        uploadedBy: {
          firstName: 'Sarah',
          lastName: 'Johnson',
          email: 'doctor@vitalsvantage.com'
        }
      },
      {
        _id: 'patient-2',
        patientId: 'VV000002',
        firstName: 'Jane',
        lastName: 'Smith',
        dateOfBirth: new Date('1982-07-22'),
        gender: 'female',
        status: 'processing',
        priority: 'low',
        createdAt: new Date(),
        uploadedBy: {
          firstName: 'Sarah',
          lastName: 'Johnson',
          email: 'doctor@vitalsvantage.com'
        }
      }
    ];

    // Sort by creation date (newest first)
    patients = patients.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      patients,
      pagination: {
        page,
        limit,
        total: patients.length,
        pages: Math.ceil(patients.length / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * @swagger
 * /api/patient/upload:
 *   post:
 *     summary: Upload patient data
 *     tags: [Patient]
 *     responses:
 *       201:
 *         description: Patient data uploaded successfully
 */
router.post('/upload', (req, res) => {
  try {
    const {
      firstName,
      lastName,
      dateOfBirth,
      gender,
      medicalRecordNumber,
      clinicalNotes,
      vitals
    } = req.body;

    // Parse vitals if provided
    let parsedVitals = {};
    if (vitals) {
      try {
        parsedVitals = typeof vitals === 'string' ? JSON.parse(vitals) : vitals;
      } catch (e) {
        console.warn('Invalid vitals format:', e);
      }
    }

    // Simulate file processing (in real app, files would be processed from req.files)
    const mockFiles = [];
    if (req.body.fileTypes) {
      const fileTypes = Array.isArray(req.body.fileTypes) ? req.body.fileTypes : [req.body.fileTypes];
      fileTypes.forEach((type, index) => {
        mockFiles.push({
          id: `file-${index}`,
          name: `${type}-file-${index}`,
          type: type,
          mimetype: type === 'xray' ? 'image/jpeg' : 'application/pdf',
          size: Math.floor(Math.random() * 5000000) + 1000000 // 1-5MB
        });
      });
    }

    // Create patient record with actual data
    const patient = {
      _id: `patient-${Date.now()}`,
      patientId: `VV${String(Date.now()).slice(-6)}`,
      firstName,
      lastName,
      dateOfBirth: new Date(dateOfBirth),
      gender,
      medicalRecordNumber,
      clinicalNotes,
      vitals: parsedVitals,
      files: mockFiles,
      uploadedBy: {
        firstName: 'System',
        lastName: 'User',
        email: 'system@vitalsvantage.com'
      },
      status: 'processing',
      createdAt: new Date()
    };

    // Store patient in storage
    if (!global.patients) {
      global.patients = [];
    }
    global.patients.push(patient);

    // Create analysis record
    const analysisId = `AN${Date.now().toString().slice(-8)}`;
    const analysis = {
      _id: `analysis-${Date.now()}`,
      analysisId,
      patientId: patient._id,
      status: 'processing',
      createdAt: new Date()
    };

    // Simulate AI processing with actual patient data
    setTimeout(async () => {
      try {
        // Import the AI engine
        const { generateMockAnalysis } = require('../services/aiEngine');
        
        // Generate analysis based on actual patient data
        const mockResults = await generateMockAnalysis(patient, mockFiles, parsedVitals);
        
        analysis.results = mockResults.results;
        analysis.aiAgent = mockResults.aiAgent;
        analysis.status = 'completed';
        analysis.completedAt = new Date();
        analysis.processingTime = Math.floor(Math.random() * 5000) + 2000;

        // Store analysis in storage
        if (!global.analyses) {
          global.analyses = [];
        }
        global.analyses.push(analysis);

        // Update patient status
        patient.status = 'analyzed';
        
        console.log(`✅ Analysis completed for patient ${patient.firstName} ${patient.lastName} (${patient.patientId})`);
        console.log(`📊 Risk Level: ${mockResults.results.overallAssessment.riskLevel}`);
        console.log(`🎯 Confidence: ${Math.round(mockResults.results.overallAssessment.confidence * 100)}%`);
        
      } catch (error) {
        console.error('AI analysis error:', error);
        analysis.status = 'failed';
        if (!global.analyses) {
          global.analyses = [];
        }
        global.analyses.push(analysis);
      }
    }, 3000);

    // Calculate age for immediate response
    const age = calculateAge(patient.dateOfBirth);

    res.status(201).json({
      message: 'Patient data uploaded successfully',
      patient: {
        ...patient,
        age
      },
      analysisId: analysis.analysisId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Helper function to calculate age
function calculateAge(dateOfBirth) {
  if (!dateOfBirth) return null;
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
}

router.get('/:id', (req, res) => {
  try {
    const patient = patients.find(p => p._id === req.params.id);
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    res.json({
      patient,
      analysis: {
        _id: 'analysis-1',
        analysisId: 'AN12345678',
        status: 'completed',
        results: {
          overallAssessment: {
            riskLevel: 'medium',
            confidence: 0.85,
            urgency: 'routine',
            recommendations: ['Follow up in 2 weeks', 'Monitor blood pressure'],
            explanation: 'Patient shows stable vital signs with minor concerns.'
          }
        }
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;