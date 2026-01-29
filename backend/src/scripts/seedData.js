const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Patient = require('../models/Patient');
const Analysis = require('../models/Analysis');

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vitalsvantage');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Patient.deleteMany({});
    await Analysis.deleteMany({});
    console.log('Cleared existing data');

    // Create test users
    const testUsers = [
      {
        email: 'doctor@vitalsvantage.com',
        password: 'doctor123',
        firstName: 'Sarah',
        lastName: 'Johnson',
        role: 'doctor',
        department: 'Emergency Medicine',
        licenseNumber: 'MD123456'
      },
      {
        email: 'admin@vitalsvantage.com',
        password: 'admin123',
        firstName: 'Michael',
        lastName: 'Chen',
        role: 'admin',
        department: 'IT Administration'
      },
      {
        email: 'dr.smith@vitalsvantage.com',
        password: 'doctor123',
        firstName: 'Robert',
        lastName: 'Smith',
        role: 'doctor',
        department: 'Cardiology',
        licenseNumber: 'MD789012'
      }
    ];

    const users = [];
    for (const userData of testUsers) {
      const salt = await bcrypt.genSalt(12);
      userData.password = await bcrypt.hash(userData.password, salt);
      const user = new User(userData);
      await user.save();
      users.push(user);
      console.log(`Created user: ${user.email}`);
    }

    // Create test patients
    const testPatients = [
      {
        firstName: 'John',
        lastName: 'Doe',
        dateOfBirth: new Date('1975-03-15'),
        gender: 'male',
        medicalRecordNumber: 'MRN001234',
        clinicalNotes: 'Patient presents with chest pain and shortness of breath. History of hypertension.',
        vitals: {
          bloodPressure: { systolic: 145, diastolic: 92 },
          heartRate: 88,
          temperature: 98.6,
          respiratoryRate: 18,
          oxygenSaturation: 96,
          weight: 180,
          height: 70
        },
        uploadedBy: users[0]._id,
        status: 'analyzed',
        priority: 'medium'
      },
      {
        firstName: 'Jane',
        lastName: 'Smith',
        dateOfBirth: new Date('1982-07-22'),
        gender: 'female',
        medicalRecordNumber: 'MRN005678',
        clinicalNotes: 'Routine chest X-ray for pre-operative clearance. No acute symptoms.',
        vitals: {
          bloodPressure: { systolic: 120, diastolic: 78 },
          heartRate: 72,
          temperature: 98.2,
          respiratoryRate: 16,
          oxygenSaturation: 99,
          weight: 135,
          height: 65
        },
        uploadedBy: users[0]._id,
        status: 'analyzed',
        priority: 'low'
      },
      {
        firstName: 'Robert',
        lastName: 'Wilson',
        dateOfBirth: new Date('1968-11-08'),
        gender: 'male',
        medicalRecordNumber: 'MRN009012',
        clinicalNotes: 'Diabetic patient with elevated creatinine. Possible diabetic nephropathy.',
        vitals: {
          bloodPressure: { systolic: 160, diastolic: 95 },
          heartRate: 95,
          temperature: 99.1,
          respiratoryRate: 20,
          oxygenSaturation: 94,
          weight: 220,
          height: 72
        },
        uploadedBy: users[2]._id,
        status: 'processing',
        priority: 'high'
      }
    ];

    const patients = [];
    for (let i = 0; i < testPatients.length; i++) {
      const patientData = testPatients[i];
      patientData.patientId = `VV${String(i + 1).padStart(6, '0')}`;
      const patient = new Patient(patientData);
      await patient.save();
      patients.push(patient);
      console.log(`Created patient: ${patient.firstName} ${patient.lastName} (${patient.patientId})`);
    }

    // Create test analyses
    const testAnalyses = [
      {
        patientId: patients[0]._id,
        analysisId: 'AN00000001',
        status: 'completed',
        results: {
          imageAnalysis: {
            findings: ['Chest X-ray shows clear lung fields', 'Heart size within normal limits'],
            abnormalities: ['Mild cardiomegaly noted'],
            confidence: 0.85,
            riskScore: 0.45,
            recommendations: ['Follow-up chest X-ray in 2-4 weeks', 'Consider echocardiogram if symptoms persist']
          },
          labAnalysis: {
            abnormalValues: [
              { parameter: 'Glucose', value: '145 mg/dL', normalRange: '70-100 mg/dL', severity: 'mild' }
            ],
            criticalFlags: [],
            summary: '1 abnormal value detected. Elevated glucose levels suggest possible diabetes.'
          },
          clinicalAnalysis: {
            keyFindings: ['Patient reports chest discomfort', 'Blood pressure elevated on presentation'],
            symptoms: ['Chest pain', 'Dyspnea'],
            possibleDiagnoses: [
              {
                diagnosis: 'Hypertensive cardiovascular disease',
                confidence: 0.75,
                reasoning: 'Elevated BP with chest symptoms and mild cardiomegaly on imaging'
              }
            ],
            riskFactors: ['Hypertension', 'Age > 50 years']
          },
          overallAssessment: {
            riskLevel: 'medium',
            confidence: 0.82,
            urgency: 'urgent',
            recommendations: [
              'Outpatient cardiology referral within 1 week',
              'Optimize blood pressure management',
              'Continue current medications as prescribed'
            ],
            followUpRequired: true,
            explanation: 'Based on the multimodal analysis, the patient shows signs of hypertensive cardiovascular disease with mild cardiomegaly. Prompt cardiology evaluation is recommended.'
          }
        },
        completedAt: new Date(),
        processingTime: 3500
      },
      {
        patientId: patients[1]._id,
        analysisId: 'AN00000002',
        status: 'completed',
        results: {
          imageAnalysis: {
            findings: ['Chest X-ray shows clear lung fields', 'Heart size within normal limits', 'No acute abnormalities'],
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
            explanation: 'Normal chest X-ray with no acute findings. Patient cleared for surgery.'
          }
        },
        completedAt: new Date(),
        processingTime: 2100
      }
    ];

    for (let i = 0; i < testAnalyses.length; i++) {
      const analysisData = testAnalyses[i];
      const analysis = new Analysis(analysisData);
      await analysis.save();
      console.log(`Created analysis: ${analysis.analysisId}`);
    }

    console.log('✅ Test data seeded successfully!');
    console.log('\nTest Credentials:');
    console.log('Doctor: doctor@vitalsvantage.com / doctor123');
    console.log('Admin: admin@vitalsvantage.com / admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();