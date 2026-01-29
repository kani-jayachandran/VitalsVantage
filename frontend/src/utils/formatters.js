// Utility functions for formatting data in the VitalsVantage application

export const formatDate = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export const formatDateTime = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export const formatPercentage = (value, decimals = 0) => {
  if (typeof value !== 'number') return '0%'
  return (value * 100).toFixed(decimals) + '%'
}

export const formatPatientAge = (dateOfBirth) => {
  if (!dateOfBirth) return 'Unknown'
  const today = new Date()
  const birthDate = new Date(dateOfBirth)
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  
  return `${age} years`
}

export const formatVitalSign = (value, unit = '') => {
  if (!value) return 'N/A'
  return `${value}${unit ? ' ' + unit : ''}`
}

export const formatBloodPressure = (systolic, diastolic) => {
  if (!systolic || !diastolic) return 'N/A'
  return `${systolic}/${diastolic} mmHg`
}

export const formatProcessingTime = (milliseconds) => {
  if (!milliseconds) return 'N/A'
  
  if (milliseconds < 1000) {
    return `${milliseconds}ms`
  } else if (milliseconds < 60000) {
    return `${(milliseconds / 1000).toFixed(1)}s`
  } else {
    const minutes = Math.floor(milliseconds / 60000)
    const seconds = Math.floor((milliseconds % 60000) / 1000)
    return `${minutes}m ${seconds}s`
  }
}

export const formatRiskLevel = (riskLevel) => {
  if (!riskLevel) return 'Unknown'
  return riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)
}

export const formatConfidenceScore = (confidence) => {
  if (typeof confidence !== 'number') return 'N/A'
  return `${Math.round(confidence * 100)}%`
}

export const truncateText = (text, maxLength = 100) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

export const formatPatientId = (id) => {
  if (!id) return 'N/A'
  // Format as VV-XXXXXX for better readability
  if (id.startsWith('VV')) {
    return id.substring(0, 2) + '-' + id.substring(2)
  }
  return id
}

export const formatAnalysisId = (id) => {
  if (!id) return 'N/A'
  // Format as AN-XXXXXXXX for better readability
  if (id.startsWith('AN')) {
    return id.substring(0, 2) + '-' + id.substring(2)
  }
  return id
}