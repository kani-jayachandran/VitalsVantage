const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  analysisId: {
    type: String,
    unique: true,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  },
  results: {
    imageAnalysis: {
      findings: [String],
      abnormalities: [String],
      confidence: Number,
      riskScore: Number,
      recommendations: [String]
    },
    labAnalysis: {
      abnormalValues: [{
        parameter: String,
        value: String,
        normalRange: String,
        severity: String
      }],
      criticalFlags: [String],
      summary: String
    },
    clinicalAnalysis: {
      keyFindings: [String],
      symptoms: [String],
      possibleDiagnoses: [{
        diagnosis: String,
        confidence: Number,
        reasoning: String
      }],
      riskFactors: [String]
    },
    overallAssessment: {
      riskLevel: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical']
      },
      confidence: Number,
      urgency: {
        type: String,
        enum: ['routine', 'urgent', 'emergent']
      },
      recommendations: [String],
      followUpRequired: Boolean,
      explanation: String
    }
  },
  aiAgent: {
    taskPlanner: {
      tasks: [String],
      priority: String,
      estimatedTime: Number
    },
    recommendationAgent: {
      primaryRecommendations: [String],
      alternativeOptions: [String],
      contraindications: [String]
    },
    explanationAgent: {
      reasoning: String,
      evidenceBased: [String],
      limitations: [String]
    }
  },
  processingTime: Number,
  createdAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date,
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedAt: Date,
  notes: String
});

// Generate analysis ID
analysisSchema.pre('save', async function(next) {
  if (!this.analysisId) {
    const count = await this.constructor.countDocuments();
    this.analysisId = `AN${String(count + 1).padStart(8, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Analysis', analysisSchema);