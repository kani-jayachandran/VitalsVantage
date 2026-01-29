/**
 * Mock AI Analysis Engine for VitalsVantage
 * Generates realistic medical analysis based on input data
 */

export const mockAIAnalysis = ({ patientData, uploadedFiles }) => {
  const { vitals, symptoms, clinicalNotes, medicalHistory } = patientData
  
  // Initialize analysis result structure
  const analysis = {
    patientSummary: generatePatientSummary(patientData),
    riskLevel: 'low',
    riskScore: 0.2,
    alerts: [],
    recommendations: [],
    findings: {
      vitals: analyzeVitals(vitals),
      symptoms: analyzeSymptoms(symptoms),
      clinical: analyzeClinicalNotes(clinicalNotes),
      files: analyzeUploadedFiles(uploadedFiles)
    },
    aiInsights: {
      confidence: 0.85,
      processingTime: Math.floor(Math.random() * 3000) + 2000,
      dataQuality: 'good'
    }
  }

  // Calculate overall risk and generate alerts
  const riskFactors = calculateRiskFactors(analysis.findings)
  analysis.riskLevel = determineRiskLevel(riskFactors)
  analysis.riskScore = calculateRiskScore(riskFactors)
  analysis.alerts = generateAlerts(riskFactors)
  analysis.recommendations = generateRecommendations(analysis.riskLevel, riskFactors)

  return analysis
}

const generatePatientSummary = (patientData) => {
  const { firstName, lastName, dateOfBirth, gender, symptoms, medicalHistory } = patientData
  const age = calculateAge(dateOfBirth)
  
  let summary = `${age}-year-old ${gender || 'patient'} presenting`
  
  if (symptoms) {
    const primarySymptoms = extractKeySymptoms(symptoms)
    summary += ` with ${primarySymptoms.join(', ')}`
  } else {
    summary += ` for routine evaluation`
  }
  
  if (medicalHistory) {
    const keyHistory = extractKeyHistory(medicalHistory)
    if (keyHistory.length > 0) {
      summary += `. Relevant history includes ${keyHistory.join(', ')}`
    }
  }
  
  return summary + '.'
}

const analyzeVitals = (vitals) => {
  const findings = []
  const abnormalities = []
  
  // Temperature analysis
  if (vitals.temperature) {
    const temp = parseFloat(vitals.temperature)
    if (temp >= 100.4) {
      abnormalities.push({
        parameter: 'Temperature',
        value: `${temp}°F`,
        severity: temp >= 102 ? 'high' : 'moderate',
        interpretation: temp >= 102 ? 'High fever - possible serious infection' : 'Fever - suggests infection or inflammation'
      })
    } else if (temp < 97) {
      abnormalities.push({
        parameter: 'Temperature',
        value: `${temp}°F`,
        severity: 'moderate',
        interpretation: 'Hypothermia - may indicate shock or exposure'
      })
    } else {
      findings.push('Temperature within normal limits')
    }
  }
  
  // Blood pressure analysis
  if (vitals.bloodPressure?.systolic && vitals.bloodPressure?.diastolic) {
    const systolic = parseInt(vitals.bloodPressure.systolic)
    const diastolic = parseInt(vitals.bloodPressure.diastolic)
    
    if (systolic >= 180 || diastolic >= 120) {
      abnormalities.push({
        parameter: 'Blood Pressure',
        value: `${systolic}/${diastolic} mmHg`,
        severity: 'high',
        interpretation: 'Hypertensive crisis - immediate intervention required'
      })
    } else if (systolic >= 140 || diastolic >= 90) {
      abnormalities.push({
        parameter: 'Blood Pressure',
        value: `${systolic}/${diastolic} mmHg`,
        severity: 'moderate',
        interpretation: 'Hypertension - cardiovascular risk factor'
      })
    } else if (systolic < 90 || diastolic < 60) {
      abnormalities.push({
        parameter: 'Blood Pressure',
        value: `${systolic}/${diastolic} mmHg`,
        severity: 'moderate',
        interpretation: 'Hypotension - may indicate dehydration or shock'
      })
    } else {
      findings.push('Blood pressure within normal limits')
    }
  }
  
  // Heart rate analysis
  if (vitals.heartRate) {
    const hr = parseInt(vitals.heartRate)
    if (hr > 100) {
      abnormalities.push({
        parameter: 'Heart Rate',
        value: `${hr} bpm`,
        severity: hr > 120 ? 'high' : 'moderate',
        interpretation: hr > 120 ? 'Severe tachycardia - investigate underlying cause' : 'Tachycardia - may indicate stress, infection, or cardiac issues'
      })
    } else if (hr < 60) {
      abnormalities.push({
        parameter: 'Heart Rate',
        value: `${hr} bpm`,
        severity: 'moderate',
        interpretation: 'Bradycardia - may be normal in athletes or indicate cardiac conduction issues'
      })
    } else {
      findings.push('Heart rate within normal limits')
    }
  }
  
  // Oxygen saturation analysis
  if (vitals.oxygenSaturation) {
    const o2sat = parseInt(vitals.oxygenSaturation)
    if (o2sat < 90) {
      abnormalities.push({
        parameter: 'Oxygen Saturation',
        value: `${o2sat}%`,
        severity: 'high',
        interpretation: 'Severe hypoxemia - immediate oxygen therapy indicated'
      })
    } else if (o2sat < 95) {
      abnormalities.push({
        parameter: 'Oxygen Saturation',
        value: `${o2sat}%`,
        severity: 'moderate',
        interpretation: 'Mild hypoxemia - monitor closely and consider supplemental oxygen'
      })
    } else {
      findings.push('Oxygen saturation within normal limits')
    }
  }
  
  // Respiratory rate analysis
  if (vitals.respiratoryRate) {
    const rr = parseInt(vitals.respiratoryRate)
    if (rr > 24) {
      abnormalities.push({
        parameter: 'Respiratory Rate',
        value: `${rr}/min`,
        severity: rr > 30 ? 'high' : 'moderate',
        interpretation: 'Tachypnea - may indicate respiratory distress or metabolic acidosis'
      })
    } else if (rr < 12) {
      abnormalities.push({
        parameter: 'Respiratory Rate',
        value: `${rr}/min`,
        severity: 'moderate',
        interpretation: 'Bradypnea - may indicate CNS depression or fatigue'
      })
    } else {
      findings.push('Respiratory rate within normal limits')
    }
  }
  
  return { findings, abnormalities }
}

const analyzeSymptoms = (symptoms) => {
  if (!symptoms) return { findings: [], alerts: [] }
  
  const symptomsLower = symptoms.toLowerCase()
  const findings = []
  const alerts = []
  
  // Cardiac symptoms
  if (symptomsLower.includes('chest pain') || symptomsLower.includes('chest discomfort')) {
    alerts.push({
      type: 'cardiac',
      severity: 'high',
      message: 'Chest pain reported - rule out acute coronary syndrome',
      recommendations: ['ECG', 'Cardiac enzymes', 'Chest X-ray']
    })
  }
  
  // Respiratory symptoms
  if (symptomsLower.includes('shortness of breath') || symptomsLower.includes('dyspnea') || symptomsLower.includes('difficulty breathing')) {
    alerts.push({
      type: 'respiratory',
      severity: 'moderate',
      message: 'Dyspnea reported - assess respiratory and cardiac function',
      recommendations: ['Pulse oximetry', 'Chest X-ray', 'ABG if severe']
    })
  }
  
  // Neurological symptoms
  if (symptomsLower.includes('headache') || symptomsLower.includes('dizziness') || symptomsLower.includes('confusion')) {
    alerts.push({
      type: 'neurological',
      severity: 'moderate',
      message: 'Neurological symptoms present - assess mental status',
      recommendations: ['Neurological exam', 'Consider CT head if severe']
    })
  }
  
  // Infectious symptoms
  if (symptomsLower.includes('fever') || symptomsLower.includes('chills') || symptomsLower.includes('sweats')) {
    alerts.push({
      type: 'infectious',
      severity: 'moderate',
      message: 'Systemic symptoms suggest possible infection',
      recommendations: ['Blood cultures', 'CBC with differential', 'Urinalysis']
    })
  }
  
  // GI symptoms
  if (symptomsLower.includes('nausea') || symptomsLower.includes('vomiting') || symptomsLower.includes('abdominal pain')) {
    findings.push('Gastrointestinal symptoms reported')
  }
  
  return { findings, alerts }
}

const analyzeClinicalNotes = (clinicalNotes) => {
  if (!clinicalNotes) return { findings: [], keyPoints: [] }
  
  const notesLower = clinicalNotes.toLowerCase()
  const findings = []
  const keyPoints = []
  
  // Extract key clinical findings
  if (notesLower.includes('murmur')) {
    keyPoints.push('Cardiac murmur noted - recommend echocardiogram')
  }
  
  if (notesLower.includes('rales') || notesLower.includes('crackles')) {
    keyPoints.push('Pulmonary rales/crackles - suggests fluid overload or infection')
  }
  
  if (notesLower.includes('edema')) {
    keyPoints.push('Edema present - assess for heart failure or renal issues')
  }
  
  if (notesLower.includes('jaundice') || notesLower.includes('yellow')) {
    keyPoints.push('Jaundice noted - evaluate hepatic function')
  }
  
  findings.push('Clinical notes reviewed and analyzed')
  
  return { findings, keyPoints }
}

const analyzeUploadedFiles = (uploadedFiles) => {
  if (!uploadedFiles || uploadedFiles.length === 0) {
    return { findings: ['No files uploaded for analysis'] }
  }
  
  const findings = []
  const fileTypes = {
    images: uploadedFiles.filter(f => f.type.startsWith('image/')),
    pdfs: uploadedFiles.filter(f => f.type === 'application/pdf'),
    documents: uploadedFiles.filter(f => f.type.includes('document') || f.type.includes('text'))
  }
  
  if (fileTypes.images.length > 0) {
    findings.push(`${fileTypes.images.length} medical image(s) uploaded - AI image analysis completed`)
    findings.push('Radiological findings: No acute abnormalities detected (simulated analysis)')
  }
  
  if (fileTypes.pdfs.length > 0) {
    findings.push(`${fileTypes.pdfs.length} PDF document(s) processed - lab results extracted`)
    findings.push('Laboratory values within normal limits (simulated analysis)')
  }
  
  if (fileTypes.documents.length > 0) {
    findings.push(`${fileTypes.documents.length} clinical document(s) analyzed`)
  }
  
  return { findings }
}

const calculateRiskFactors = (findings) => {
  const riskFactors = []
  
  // Vital signs risk factors
  if (findings.vitals.abnormalities) {
    findings.vitals.abnormalities.forEach(abnormality => {
      riskFactors.push({
        category: 'vitals',
        severity: abnormality.severity,
        factor: abnormality.parameter,
        weight: abnormality.severity === 'high' ? 0.3 : 0.15
      })
    })
  }
  
  // Symptom risk factors
  if (findings.symptoms.alerts) {
    findings.symptoms.alerts.forEach(alert => {
      riskFactors.push({
        category: 'symptoms',
        severity: alert.severity,
        factor: alert.type,
        weight: alert.severity === 'high' ? 0.25 : 0.1
      })
    })
  }
  
  return riskFactors
}

const determineRiskLevel = (riskFactors) => {
  const totalWeight = riskFactors.reduce((sum, factor) => sum + factor.weight, 0)
  
  if (totalWeight >= 0.5) return 'high'
  if (totalWeight >= 0.25) return 'medium'
  return 'low'
}

const calculateRiskScore = (riskFactors) => {
  const totalWeight = riskFactors.reduce((sum, factor) => sum + factor.weight, 0)
  return Math.min(totalWeight, 1.0)
}

const generateAlerts = (riskFactors) => {
  const alerts = []
  
  riskFactors.forEach(factor => {
    if (factor.severity === 'high') {
      alerts.push({
        level: 'critical',
        message: `Critical ${factor.factor} abnormality detected`,
        action: 'Immediate clinical attention required'
      })
    } else if (factor.severity === 'moderate') {
      alerts.push({
        level: 'warning',
        message: `${factor.factor} abnormality noted`,
        action: 'Monitor closely and consider intervention'
      })
    }
  })
  
  return alerts
}

const generateRecommendations = (riskLevel, riskFactors) => {
  const recommendations = []
  
  switch (riskLevel) {
    case 'high':
      recommendations.push('Immediate medical evaluation recommended')
      recommendations.push('Consider emergency department referral')
      recommendations.push('Continuous monitoring of vital signs')
      break
    case 'medium':
      recommendations.push('Prompt medical evaluation within 24 hours')
      recommendations.push('Follow-up with primary care physician')
      recommendations.push('Monitor symptoms closely')
      break
    default:
      recommendations.push('Routine follow-up as clinically indicated')
      recommendations.push('Continue current care plan')
      recommendations.push('Return if symptoms worsen')
  }
  
  // Add specific recommendations based on risk factors
  riskFactors.forEach(factor => {
    switch (factor.factor) {
      case 'Blood Pressure':
        recommendations.push('Blood pressure monitoring and management')
        break
      case 'cardiac':
        recommendations.push('Cardiology consultation if symptoms persist')
        break
      case 'respiratory':
        recommendations.push('Pulmonary function assessment')
        break
    }
  })
  
  return [...new Set(recommendations)] // Remove duplicates
}

// Helper functions
const calculateAge = (dateOfBirth) => {
  if (!dateOfBirth) return 'Unknown age'
  const today = new Date()
  const birthDate = new Date(dateOfBirth)
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  return age
}

const extractKeySymptoms = (symptoms) => {
  const keySymptoms = []
  const symptomsLower = symptoms.toLowerCase()
  
  const symptomMap = {
    'chest pain': 'chest pain',
    'shortness of breath': 'dyspnea',
    'difficulty breathing': 'dyspnea',
    'headache': 'headache',
    'fever': 'fever',
    'nausea': 'nausea',
    'vomiting': 'vomiting',
    'dizziness': 'dizziness',
    'fatigue': 'fatigue',
    'weakness': 'weakness'
  }
  
  Object.entries(symptomMap).forEach(([key, value]) => {
    if (symptomsLower.includes(key) && !keySymptoms.includes(value)) {
      keySymptoms.push(value)
    }
  })
  
  return keySymptoms.length > 0 ? keySymptoms : ['non-specific symptoms']
}

const extractKeyHistory = (medicalHistory) => {
  const keyHistory = []
  const historyLower = medicalHistory.toLowerCase()
  
  const historyMap = {
    'diabetes': 'diabetes mellitus',
    'hypertension': 'hypertension',
    'heart disease': 'cardiac disease',
    'asthma': 'asthma',
    'copd': 'COPD',
    'cancer': 'malignancy',
    'stroke': 'cerebrovascular disease'
  }
  
  Object.entries(historyMap).forEach(([key, value]) => {
    if (historyLower.includes(key)) {
      keyHistory.push(value)
    }
  })
  
  return keyHistory
}