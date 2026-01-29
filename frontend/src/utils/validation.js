// Validation utilities for VitalsVantage application

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password) => {
  return {
    isValid: password.length >= 6,
    errors: password.length < 6 ? ['Password must be at least 6 characters long'] : []
  }
}

export const validatePatientData = (data) => {
  const errors = []
  
  if (!data.firstName?.trim()) {
    errors.push('First name is required')
  }
  
  if (!data.lastName?.trim()) {
    errors.push('Last name is required')
  }
  
  if (!data.dateOfBirth) {
    errors.push('Date of birth is required')
  } else {
    const birthDate = new Date(data.dateOfBirth)
    const today = new Date()
    if (birthDate > today) {
      errors.push('Date of birth cannot be in the future')
    }
    if (birthDate < new Date('1900-01-01')) {
      errors.push('Date of birth seems invalid')
    }
  }
  
  if (!data.gender) {
    errors.push('Gender is required')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validateVitalSigns = (vitals) => {
  const errors = []
  const warnings = []
  
  // Blood Pressure validation
  if (vitals.bloodPressure?.systolic) {
    const systolic = parseFloat(vitals.bloodPressure.systolic)
    if (systolic < 70 || systolic > 200) {
      errors.push('Systolic blood pressure seems out of normal range (70-200 mmHg)')
    } else if (systolic < 90 || systolic > 140) {
      warnings.push('Systolic blood pressure is outside normal range (90-140 mmHg)')
    }
  }
  
  if (vitals.bloodPressure?.diastolic) {
    const diastolic = parseFloat(vitals.bloodPressure.diastolic)
    if (diastolic < 40 || diastolic > 120) {
      errors.push('Diastolic blood pressure seems out of normal range (40-120 mmHg)')
    } else if (diastolic < 60 || diastolic > 90) {
      warnings.push('Diastolic blood pressure is outside normal range (60-90 mmHg)')
    }
  }
  
  // Heart Rate validation
  if (vitals.heartRate) {
    const hr = parseFloat(vitals.heartRate)
    if (hr < 30 || hr > 200) {
      errors.push('Heart rate seems out of normal range (30-200 bpm)')
    } else if (hr < 60 || hr > 100) {
      warnings.push('Heart rate is outside normal range (60-100 bpm)')
    }
  }
  
  // Temperature validation
  if (vitals.temperature) {
    const temp = parseFloat(vitals.temperature)
    if (temp < 90 || temp > 110) {
      errors.push('Temperature seems out of normal range (90-110°F)')
    } else if (temp < 97 || temp > 99) {
      warnings.push('Temperature is outside normal range (97-99°F)')
    }
  }
  
  // Respiratory Rate validation
  if (vitals.respiratoryRate) {
    const rr = parseFloat(vitals.respiratoryRate)
    if (rr < 8 || rr > 40) {
      errors.push('Respiratory rate seems out of normal range (8-40 /min)')
    } else if (rr < 12 || rr > 20) {
      warnings.push('Respiratory rate is outside normal range (12-20 /min)')
    }
  }
  
  // Oxygen Saturation validation
  if (vitals.oxygenSaturation) {
    const o2 = parseFloat(vitals.oxygenSaturation)
    if (o2 < 70 || o2 > 100) {
      errors.push('Oxygen saturation seems out of normal range (70-100%)')
    } else if (o2 < 95) {
      warnings.push('Oxygen saturation is below normal range (95-100%)')
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings
  }
}

export const validateFileUpload = (file) => {
  const errors = []
  const maxSize = 10 * 1024 * 1024 // 10MB
  
  if (!file) {
    errors.push('No file selected')
    return { isValid: false, errors }
  }
  
  if (file.size > maxSize) {
    errors.push(`File size (${formatFileSize(file.size)}) exceeds maximum allowed size (10MB)`)
  }
  
  const allowedTypes = [
    'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/tiff',
    'application/pdf', 'text/plain', 'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
  
  if (!allowedTypes.includes(file.type)) {
    errors.push(`File type (${file.type}) is not supported`)
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validateMedicalRecordNumber = (mrn) => {
  if (!mrn) return { isValid: true, errors: [] } // Optional field
  
  const errors = []
  
  // Basic format validation (alphanumeric, 6-20 characters)
  const mrnRegex = /^[A-Za-z0-9]{6,20}$/
  if (!mrnRegex.test(mrn)) {
    errors.push('Medical Record Number must be 6-20 alphanumeric characters')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validateAnalysisId = (analysisId) => {
  if (!analysisId) {
    return { isValid: false, errors: ['Analysis ID is required'] }
  }
  
  const errors = []
  
  // Should start with 'AN' followed by 8 digits
  const analysisIdRegex = /^AN\d{8}$/
  if (!analysisIdRegex.test(analysisId)) {
    errors.push('Invalid analysis ID format')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validatePatientId = (patientId) => {
  if (!patientId) {
    return { isValid: false, errors: ['Patient ID is required'] }
  }
  
  const errors = []
  
  // Should start with 'VV' followed by 6 digits
  const patientIdRegex = /^VV\d{6}$/
  if (!patientIdRegex.test(patientId)) {
    errors.push('Invalid patient ID format')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Helper function for file size formatting
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input
  
  // Remove potentially harmful characters
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim()
}

export const validateSearchQuery = (query) => {
  if (!query || typeof query !== 'string') {
    return { isValid: false, errors: ['Search query is required'] }
  }
  
  const errors = []
  
  if (query.length < 2) {
    errors.push('Search query must be at least 2 characters long')
  }
  
  if (query.length > 100) {
    errors.push('Search query must be less than 100 characters')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}