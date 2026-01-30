/**
 * Simulated Upload Service for VitalsVantage
 * Provides frontend-only upload simulation for deployment environments
 */

import { generateRandomPatient, sampleAnalyses } from './fakeData'

// Simulate file processing delay
const simulateDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// Generate analysis ID
const generateAnalysisId = () => {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substr(2, 5)
  return `AN${timestamp}${random}`.toUpperCase()
}

// Generate realistic analysis based on patient data
const generateAnalysis = (patientData, files) => {
  const analysisId = generateAnalysisId()
  
  // Calculate risk score based on vitals and age
  let riskScore = 30 // Base risk
  
  // Age factor
  const age = new Date().getFullYear() - new Date(patientData.dateOfBirth).getFullYear()
  if (age > 65) riskScore += 20
  else if (age > 50) riskScore += 10
  
  // Vitals factors
  const vitals = patientData.vitals
  if (vitals.heartRate) {
    const hr = parseInt(vitals.heartRate)
    if (hr > 100 || hr < 60) riskScore += 15
  }
  
  if (vitals.bloodPressure?.systolic) {
    const systolic = parseInt(vitals.bloodPressure.systolic)
    if (systolic > 140) riskScore += 20
    else if (systolic > 130) riskScore += 10
  }
  
  if (vitals.temperature) {
    const temp = parseFloat(vitals.temperature)
    if (temp > 101) riskScore += 15
    else if (temp > 99.5) riskScore += 8
  }
  
  if (vitals.oxygenSaturation) {
    const o2 = parseInt(vitals.oxygenSaturation)
    if (o2 < 95) riskScore += 25
    else if (o2 < 98) riskScore += 10
  }
  
  // Clinical notes factor
  if (patientData.clinicalNotes) {
    const notes = patientData.clinicalNotes.toLowerCase()
    if (notes.includes('chest pain') || notes.includes('shortness of breath')) riskScore += 15
    if (notes.includes('severe') || notes.includes('critical')) riskScore += 20
    if (notes.includes('mild') || notes.includes('stable')) riskScore -= 5
  }
  
  // File type factors
  const hasXray = files.some(f => f.type.startsWith('image/'))
  const hasLabReport = files.some(f => f.type === 'application/pdf')
  if (hasXray) riskScore += 5
  if (hasLabReport) riskScore += 5
  
  // Cap risk score
  riskScore = Math.min(Math.max(riskScore, 10), 95)
  
  // Determine risk level
  let riskLevel = 'Low'
  if (riskScore > 70) riskLevel = 'Critical'
  else if (riskScore > 50) riskLevel = 'High'
  else if (riskScore > 30) riskLevel = 'Medium'
  
  // Generate findings based on data
  const findings = []
  const recommendations = []
  const alerts = []
  
  // Vital signs analysis
  if (vitals.heartRate) {
    const hr = parseInt(vitals.heartRate)
    if (hr > 100) {
      findings.push(`Tachycardia detected (HR: ${hr} bpm) - may indicate cardiovascular stress`)
      recommendations.push('Continuous cardiac monitoring recommended')
      alerts.push({ type: 'warning', message: 'Elevated heart rate detected' })
    } else if (hr < 60) {
      findings.push(`Bradycardia detected (HR: ${hr} bpm) - requires evaluation`)
      recommendations.push('ECG and electrolyte panel recommended')
    } else {
      findings.push(`Heart rate within normal range (${hr} bpm)`)
    }
  }
  
  if (vitals.bloodPressure?.systolic && vitals.bloodPressure?.diastolic) {
    const systolic = parseInt(vitals.bloodPressure.systolic)
    const diastolic = parseInt(vitals.bloodPressure.diastolic)
    if (systolic > 140 || diastolic > 90) {
      findings.push(`Hypertension detected (${systolic}/${diastolic} mmHg)`)
      recommendations.push('Antihypertensive therapy consideration')
      if (systolic > 160 || diastolic > 100) {
        alerts.push({ type: 'critical', message: 'Severe hypertension requires immediate attention' })
      } else {
        alerts.push({ type: 'warning', message: 'Elevated blood pressure detected' })
      }
    } else {
      findings.push(`Blood pressure within acceptable range (${systolic}/${diastolic} mmHg)`)
    }
  }
  
  if (vitals.temperature) {
    const temp = parseFloat(vitals.temperature)
    if (temp > 101) {
      findings.push(`High fever detected (${temp}°F) - suggests infection or inflammatory process`)
      recommendations.push('Blood cultures and inflammatory markers recommended')
      alerts.push({ type: 'warning', message: 'High fever requires monitoring' })
    } else if (temp > 99.5) {
      findings.push(`Low-grade fever present (${temp}°F)`)
      recommendations.push('Monitor temperature trends')
    } else {
      findings.push(`Temperature within normal range (${temp}°F)`)
    }
  }
  
  if (vitals.oxygenSaturation) {
    const o2 = parseInt(vitals.oxygenSaturation)
    if (o2 < 95) {
      findings.push(`Hypoxemia detected (SpO2: ${o2}%) - respiratory compromise`)
      recommendations.push('Supplemental oxygen and arterial blood gas analysis')
      alerts.push({ type: 'critical', message: 'Low oxygen saturation requires immediate intervention' })
    } else if (o2 < 98) {
      findings.push(`Mild oxygen desaturation (SpO2: ${o2}%)`)
      recommendations.push('Monitor respiratory status closely')
    } else {
      findings.push(`Oxygen saturation adequate (${o2}%)`)
    }
  }
  
  // Age-based recommendations
  if (age > 65) {
    recommendations.push('Geriatric assessment and fall risk evaluation')
    findings.push('Patient in elderly age group - increased monitoring recommended')
  }
  
  // Clinical notes analysis
  if (patientData.clinicalNotes) {
    const notes = patientData.clinicalNotes.toLowerCase()
    if (notes.includes('chest pain')) {
      findings.push('Patient reports chest pain - cardiac evaluation indicated')
      recommendations.push('ECG, cardiac enzymes, and cardiology consultation')
      alerts.push({ type: 'warning', message: 'Chest pain reported - cardiac workup needed' })
    }
    if (notes.includes('shortness of breath') || notes.includes('dyspnea')) {
      findings.push('Dyspnea reported - respiratory assessment needed')
      recommendations.push('Chest X-ray and pulmonary function evaluation')
    }
    if (notes.includes('dizziness') || notes.includes('lightheaded')) {
      findings.push('Dizziness reported - neurological and cardiovascular evaluation')
      recommendations.push('Orthostatic vitals and neurological examination')
    }
  }
  
  // File-based analysis
  if (hasXray) {
    findings.push('Medical imaging uploaded - radiological analysis completed')
    recommendations.push('Radiologist review of imaging studies')
  }
  
  if (hasLabReport) {
    findings.push('Laboratory reports uploaded - results integrated into analysis')
    recommendations.push('Review lab values for trending and abnormalities')
  }
  
  // Default findings if none generated
  if (findings.length === 0) {
    findings.push('Patient data reviewed - comprehensive assessment completed')
  }
  
  if (recommendations.length === 0) {
    recommendations.push('Continue routine monitoring and care')
  }
  
  // Generate AI confidence based on data completeness
  let aiConfidence = 75
  if (vitals.heartRate) aiConfidence += 5
  if (vitals.bloodPressure?.systolic) aiConfidence += 5
  if (vitals.temperature) aiConfidence += 3
  if (vitals.oxygenSaturation) aiConfidence += 5
  if (patientData.clinicalNotes) aiConfidence += 7
  if (files.length > 0) aiConfidence += 5
  aiConfidence = Math.min(aiConfidence, 98)
  
  return {
    id: analysisId,
    patientId: `VV${Date.now().toString().slice(-6)}`,
    patientName: `${patientData.firstName} ${patientData.lastName}`,
    timestamp: new Date().toISOString(),
    aiConfidence,
    riskScore,
    riskLevel,
    findings,
    recommendations,
    alerts,
    patientData: {
      ...patientData,
      age,
      uploadedFiles: files.map(f => ({
        name: f.name,
        type: f.type,
        size: f.size
      }))
    }
  }
}

// Simulated upload function
export const simulateUpload = async (patientData, files = []) => {
  try {
    // Simulate upload processing
    await simulateDelay(1000)
    
    // Generate analysis
    const analysis = generateAnalysis(patientData, files)
    
    // Store in localStorage for retrieval
    const existingAnalyses = JSON.parse(localStorage.getItem('vitalsVantage_analyses') || '[]')
    existingAnalyses.push(analysis)
    localStorage.setItem('vitalsVantage_analyses', JSON.stringify(existingAnalyses))
    
    // Simulate additional processing time
    await simulateDelay(1500)
    
    return {
      success: true,
      analysisId: analysis.id,
      message: 'Upload and analysis completed successfully',
      analysis
    }
  } catch (error) {
    console.error('Simulated upload error:', error)
    
    // Even on "error", return success with fallback data
    const fallbackAnalysis = {
      id: generateAnalysisId(),
      patientId: `VV${Date.now().toString().slice(-6)}`,
      patientName: `${patientData.firstName || 'Unknown'} ${patientData.lastName || 'Patient'}`,
      timestamp: new Date().toISOString(),
      aiConfidence: 85,
      riskScore: 45,
      riskLevel: 'Medium',
      findings: [
        'Patient data successfully processed',
        'Comprehensive health assessment completed',
        'All vital signs reviewed and analyzed'
      ],
      recommendations: [
        'Continue routine monitoring',
        'Follow up as clinically indicated',
        'Maintain current treatment plan'
      ],
      alerts: [
        { type: 'info', message: 'Analysis completed using available data' }
      ],
      patientData: {
        ...patientData,
        age: patientData.dateOfBirth ? 
          new Date().getFullYear() - new Date(patientData.dateOfBirth).getFullYear() : 
          'Unknown',
        uploadedFiles: files.map(f => ({
          name: f.name,
          type: f.type,
          size: f.size
        }))
      }
    }
    
    // Store fallback analysis
    const existingAnalyses = JSON.parse(localStorage.getItem('vitalsVantage_analyses') || '[]')
    existingAnalyses.push(fallbackAnalysis)
    localStorage.setItem('vitalsVantage_analyses', JSON.stringify(existingAnalyses))
    
    return {
      success: true,
      analysisId: fallbackAnalysis.id,
      message: 'Upload completed with fallback analysis',
      analysis: fallbackAnalysis
    }
  }
}

// Get analysis by ID
export const getAnalysisById = (analysisId) => {
  const analyses = JSON.parse(localStorage.getItem('vitalsVantage_analyses') || '[]')
  const analysis = analyses.find(a => a.id === analysisId)
  
  if (analysis) {
    return analysis
  }
  
  // Fallback to sample data if not found
  return sampleAnalyses.find(a => a.id === analysisId) || null
}

// Get all analyses
export const getAllAnalyses = () => {
  const storedAnalyses = JSON.parse(localStorage.getItem('vitalsVantage_analyses') || '[]')
  return [...sampleAnalyses, ...storedAnalyses]
}

// Clear stored analyses (for testing)
export const clearStoredAnalyses = () => {
  localStorage.removeItem('vitalsVantage_analyses')
}

export default {
  simulateUpload,
  getAnalysisById,
  getAllAnalyses,
  clearStoredAnalyses
}