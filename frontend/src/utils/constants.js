// Application constants for VitalsVantage

export const APP_CONFIG = {
  name: 'VitalsVantage',
  version: '1.0.0',
  description: 'AI Clinical Co-Pilot for Smarter Healthcare Decisions'
}

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    profile: '/auth/profile'
  },
  patient: {
    list: '/patient/list',
    upload: '/patient/upload',
    details: '/patient'
  },
  analysis: {
    list: '/analysis/list',
    details: '/analysis',
    rerun: '/analysis/rerun'
  },
  admin: {
    metrics: '/admin/metrics',
    users: '/admin/users'
  }
}

export const PATIENT_STATUS = {
  UPLOADED: 'uploaded',
  PROCESSING: 'processing',
  ANALYZED: 'analyzed',
  REVIEWED: 'reviewed',
  ARCHIVED: 'archived'
}

export const ANALYSIS_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed'
}

export const RISK_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
}

export const PRIORITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
}

export const USER_ROLES = {
  DOCTOR: 'doctor',
  ADMIN: 'admin'
}

export const FILE_TYPES = {
  XRAY: 'xray',
  LAB_REPORT: 'lab_report',
  CLINICAL_NOTES: 'clinical_notes',
  OTHER: 'other'
}

export const VITAL_RANGES = {
  heartRate: { min: 60, max: 100, unit: 'bpm', name: 'Heart Rate' },
  temperature: { min: 97, max: 99, unit: '°F', name: 'Temperature' },
  respiratoryRate: { min: 12, max: 20, unit: '/min', name: 'Respiratory Rate' },
  oxygenSaturation: { min: 95, max: 100, unit: '%', name: 'Oxygen Saturation' },
  systolic: { min: 90, max: 140, unit: 'mmHg', name: 'Systolic BP' },
  diastolic: { min: 60, max: 90, unit: 'mmHg', name: 'Diastolic BP' }
}

export const SUPPORTED_FILE_TYPES = {
  images: ['.jpeg', '.jpg', '.png', '.gif', '.bmp', '.tiff', '.dcm'],
  documents: ['.pdf', '.doc', '.docx', '.txt'],
  maxSize: 10 * 1024 * 1024 // 10MB
}

export const CHART_COLORS = {
  primary: '#0ea5e9',
  secondary: '#14b8a6',
  success: '#22c55e',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#3b82f6',
  light: '#f8fafc',
  dark: '#1e293b'
}

export const ANIMATION_DURATIONS = {
  fast: 200,
  normal: 300,
  slow: 500
}

export const PAGINATION_DEFAULTS = {
  page: 1,
  limit: 10,
  maxLimit: 100
}

export const TOAST_MESSAGES = {
  success: {
    login: 'Login successful!',
    upload: 'Patient data uploaded successfully!',
    analysis: 'Analysis completed!',
    save: 'Data saved successfully!',
    delete: 'Item deleted successfully!'
  },
  error: {
    login: 'Login failed. Please check your credentials.',
    upload: 'Upload failed. Please try again.',
    analysis: 'Analysis failed. Please contact support.',
    network: 'Network error. Please check your connection.',
    generic: 'Something went wrong. Please try again.'
  },
  info: {
    processing: 'Processing your request...',
    loading: 'Loading data...',
    saving: 'Saving changes...'
  }
}

export const USER_CREDENTIALS = [
  {
    email: 'doctor@vitalsvantage.com',
    password: 'doctor123',
    role: 'Doctor',
    name: 'Dr. Sarah Johnson'
  },
  {
    email: 'admin@vitalsvantage.com',
    password: 'admin123',
    role: 'Admin',
    name: 'Michael Chen'
  }
]

export const MEDICAL_SPECIALTIES = [
  'Emergency Medicine',
  'Internal Medicine',
  'Cardiology',
  'Pulmonology',
  'Radiology',
  'Pathology',
  'Family Medicine',
  'Critical Care',
  'Pediatrics',
  'Surgery',
  'Neurology',
  'Oncology'
]

export const ANALYSIS_CONFIDENCE_THRESHOLDS = {
  high: 0.8,
  medium: 0.6,
  low: 0.4
}

export const SYSTEM_HEALTH_STATUS = {
  ONLINE: 'online',
  OFFLINE: 'offline',
  MAINTENANCE: 'maintenance',
  ERROR: 'error'
}