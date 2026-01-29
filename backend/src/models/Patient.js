const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  patientId: {
    type: String,
    required: true,
    unique: true
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    required: true
  },
  medicalRecordNumber: {
    type: String,
    unique: true,
    sparse: true
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  files: [{
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    path: String,
    type: {
      type: String,
      enum: ['xray', 'lab_report', 'clinical_notes', 'other']
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  clinicalNotes: {
    type: String,
    trim: true
  },
  vitals: {
    bloodPressure: {
      systolic: Number,
      diastolic: Number
    },
    heartRate: Number,
    temperature: Number,
    respiratoryRate: Number,
    oxygenSaturation: Number,
    weight: Number,
    height: Number
  },
  status: {
    type: String,
    enum: ['uploaded', 'processing', 'analyzed', 'reviewed', 'archived'],
    default: 'uploaded'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
patientSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Generate patient ID
patientSchema.pre('save', async function(next) {
  if (!this.patientId) {
    try {
      const count = await this.constructor.countDocuments();
      this.patientId = `VV${String(count + 1).padStart(6, '0')}`;
    } catch (error) {
      console.error('Error generating patientId:', error);
      // Fallback to timestamp-based ID
      this.patientId = `VV${Date.now()}`;
    }
  }
  next();
});

module.exports = mongoose.model('Patient', patientSchema);