/**
 * Clinical Analysis Engine for VitalsVantage
 * Rule-based analysis system that evaluates patient data and generates clinical insights
 */

// Clinical risk assessment rules
export const assessRisk = (patientData) => {
  const { vitals, clinicalNotes, files, medicalHistory } = patientData;
  let riskScore = 0;
  let riskLevel = 'low';
  let alerts = [];
  let reasoning = [];

  // Extract symptoms from clinical notes
  const symptoms = extractSymptoms(clinicalNotes);
  
  // Critical Risk Conditions (Score 40+)
  if (vitals.oxygenSaturation && parseFloat(vitals.oxygenSaturation) < 92) {
    riskScore += 40;
    alerts.push({
      type: 'critical',
      title: 'Severe Hypoxemia',
      message: `Oxygen saturation ${vitals.oxygenSaturation}% is critically low`,
      recommendation: 'Immediate oxygen therapy and respiratory assessment required'
    });
    reasoning.push('Critical hypoxemia detected - immediate intervention needed');
  }

  if (symptoms.chestPain) {
    riskScore += 35;
    alerts.push({
      type: 'critical',
      title: 'Chest Pain Alert',
      message: 'Patient reports chest pain - potential cardiac event',
      recommendation: 'ECG, cardiac enzymes, and immediate cardiology consultation'
    });
    reasoning.push('Chest pain requires immediate cardiac evaluation');
  }

  if (vitals.temperature && parseFloat(vitals.temperature) > 103) {
    riskScore += 30;
    alerts.push({
      type: 'critical',
      title: 'High Fever',
      message: `Temperature ${vitals.temperature}°F indicates severe infection`,
      recommendation: 'Blood cultures, broad-spectrum antibiotics consideration'
    });
    reasoning.push('High fever suggests serious systemic infection');
  }

  // Hypertensive Crisis
  const systolic = parseFloat(vitals.bloodPressure?.systolic);
  const diastolic = parseFloat(vitals.bloodPressure?.diastolic);
  
  if ((systolic && systolic > 170) || (diastolic && diastolic > 110)) {
    riskScore += 35;
    alerts.push({
      type: 'critical',
      title: 'Hypertensive Crisis',
      message: `BP ${systolic}/${diastolic} mmHg is dangerously elevated`,
      recommendation: 'Immediate antihypertensive therapy and end-organ assessment'
    });
    reasoning.push('Hypertensive crisis requires immediate blood pressure control');
  }

  // High Risk Conditions (Score 20-39)
  if (symptoms.fever && vitals.temperature && parseFloat(vitals.temperature) > 100.4) {
    riskScore += 20;
    alerts.push({
      type: 'warning',
      title: 'Fever Alert',
      message: `Temperature ${vitals.temperature}°F indicates infection`,
      recommendation: 'Monitor closely, consider infection workup'
    });
    reasoning.push('Fever suggests infectious process requiring monitoring');
  }

  if ((systolic && systolic > 140) || (diastolic && diastolic > 90)) {
    riskScore += 20;
    alerts.push({
      type: 'warning',
      title: 'Hypertension',
      message: `BP ${systolic}/${diastolic} mmHg is elevated`,
      recommendation: 'Blood pressure monitoring and management needed'
    });
    reasoning.push('Elevated blood pressure requires management');
  }

  if (vitals.respiratoryRate && parseFloat(vitals.respiratoryRate) > 24) {
    riskScore += 25;
    alerts.push({
      type: 'warning',
      title: 'Respiratory Distress',
      message: `Respiratory rate ${vitals.respiratoryRate}/min is elevated`,
      recommendation: 'Assess for respiratory compromise, consider chest imaging'
    });
    reasoning.push('Tachypnea indicates potential respiratory compromise');
  }

  if (vitals.heartRate && parseFloat(vitals.heartRate) > 120) {
    riskScore += 20;
    alerts.push({
      type: 'warning',
      title: 'Tachycardia',
      message: `Heart rate ${vitals.heartRate} bpm is elevated`,
      recommendation: 'Evaluate for underlying cause of tachycardia'
    });
    reasoning.push('Elevated heart rate suggests physiologic stress');
  }

  if (vitals.heartRate && parseFloat(vitals.heartRate) < 50) {
    riskScore += 25;
    alerts.push({
      type: 'warning',
      title: 'Bradycardia',
      message: `Heart rate ${vitals.heartRate} bpm is too low`,
      recommendation: 'ECG and cardiac conduction assessment needed'
    });
    reasoning.push('Bradycardia may indicate conduction abnormalities');
  }

  // Medium Risk Conditions (Score 10-19)
  if (symptoms.breathlessness || symptoms.shortness) {
    riskScore += 15;
    alerts.push({
      type: 'info',
      title: 'Dyspnea',
      message: 'Patient reports difficulty breathing',
      recommendation: 'Pulmonary function assessment and chest imaging'
    });
    reasoning.push('Shortness of breath requires respiratory evaluation');
  }

  if (symptoms.dizziness || symptoms.lightheaded) {
    riskScore += 10;
    alerts.push({
      type: 'info',
      title: 'Dizziness',
      message: 'Patient reports dizziness or lightheadedness',
      recommendation: 'Orthostatic vitals and neurological assessment'
    });
    reasoning.push('Dizziness may indicate cardiovascular or neurological issues');
  }

  // File-based risk factors
  if (files.some(f => f.type.startsWith('image/'))) {
    alerts.push({
      type: 'info',
      title: 'Medical Imaging Available',
      message: 'Medical images uploaded for AI analysis',
      recommendation: 'Radiological review and correlation with clinical findings'
    });
  }

  // Determine final risk level
  if (riskScore >= 60) {
    riskLevel = 'critical';
  } else if (riskScore >= 30) {
    riskLevel = 'high';
  } else if (riskScore >= 15) {
    riskLevel = 'medium';
  } else {
    riskLevel = 'low';
  }

  return {
    riskLevel,
    riskScore,
    alerts,
    reasoning,
    confidence: Math.min(95, 70 + (alerts.length * 5)),
    symptoms
  };
};

// Extract symptoms from clinical notes using keyword matching
export const extractSymptoms = (clinicalNotes) => {
  if (!clinicalNotes) return {};
  
  const text = clinicalNotes.toLowerCase();
  
  return {
    fever: /fever|febrile|temperature|hot|chills/i.test(text),
    chestPain: /chest pain|chest discomfort|angina|cardiac pain/i.test(text),
    breathlessness: /shortness of breath|dyspnea|breathless|sob|difficulty breathing/i.test(text),
    shortness: /shortness of breath|dyspnea|breathless|sob|difficulty breathing/i.test(text),
    cough: /cough|coughing|productive cough|dry cough/i.test(text),
    dizziness: /dizziness|dizzy|lightheaded|vertigo|unsteady/i.test(text),
    lightheaded: /lightheaded|light-headed|faint|fainting/i.test(text),
    fatigue: /fatigue|tired|exhausted|weakness|weak/i.test(text),
    nausea: /nausea|nauseous|vomiting|vomit|sick to stomach/i.test(text),
    headache: /headache|head pain|migraine|cephalgia/i.test(text),
    abdominalPain: /abdominal pain|stomach pain|belly pain|abd pain/i.test(text),
    backPain: /back pain|lower back|spine pain|lumbar pain/i.test(text),
    jointPain: /joint pain|arthritis|knee pain|hip pain|shoulder pain/i.test(text)
  };
};

// Generate comprehensive medical summary
export const generateMedicalSummary = (patientData, riskAssessment) => {
  const { firstName, lastName, age, gender, clinicalNotes, vitals, files } = patientData;
  const { riskLevel, symptoms, alerts } = riskAssessment;
  
  let summary = `${firstName} ${lastName} is a ${age || 'adult'} year old ${gender || 'patient'} `;
  
  // Chief complaint from symptoms
  const activeSymptoms = Object.entries(symptoms)
    .filter(([_, present]) => present)
    .map(([symptom, _]) => symptom.replace(/([A-Z])/g, ' $1').toLowerCase());
  
  if (activeSymptoms.length > 0) {
    summary += `presenting with ${activeSymptoms.slice(0, 3).join(', ')}`;
    if (activeSymptoms.length > 3) {
      summary += ` and ${activeSymptoms.length - 3} other symptoms`;
    }
    summary += '. ';
  } else if (clinicalNotes) {
    summary += `presenting for evaluation. `;
  } else {
    summary += `for routine assessment. `;
  }

  // Vital signs assessment
  const vitalFindings = [];
  if (vitals.temperature && parseFloat(vitals.temperature) > 100.4) {
    vitalFindings.push(`fever (${vitals.temperature}°F)`);
  }
  if (vitals.heartRate) {
    const hr = parseFloat(vitals.heartRate);
    if (hr > 100) vitalFindings.push(`tachycardia (${hr} bpm)`);
    else if (hr < 60) vitalFindings.push(`bradycardia (${hr} bpm)`);
  }
  if (vitals.bloodPressure?.systolic && vitals.bloodPressure?.diastolic) {
    const sys = parseFloat(vitals.bloodPressure.systolic);
    const dia = parseFloat(vitals.bloodPressure.diastolic);
    if (sys > 140 || dia > 90) {
      vitalFindings.push(`hypertension (${sys}/${dia} mmHg)`);
    }
  }
  if (vitals.oxygenSaturation && parseFloat(vitals.oxygenSaturation) < 95) {
    vitalFindings.push(`hypoxemia (${vitals.oxygenSaturation}%)`);
  }

  if (vitalFindings.length > 0) {
    summary += `Vital signs reveal ${vitalFindings.join(', ')}. `;
  } else {
    summary += `Vital signs are within normal limits. `;
  }

  // File analysis
  if (files && files.length > 0) {
    const imageFiles = files.filter(f => f.type && f.type.startsWith('image/')).length;
    const pdfFiles = files.filter(f => f.type === 'application/pdf').length;
    
    if (imageFiles > 0) {
      summary += `${imageFiles} medical image${imageFiles > 1 ? 's' : ''} uploaded for analysis. `;
    }
    if (pdfFiles > 0) {
      summary += `${pdfFiles} document${pdfFiles > 1 ? 's' : ''} provided for review. `;
    }
  }

  // Risk assessment
  summary += `Overall clinical risk is assessed as ${riskLevel.toUpperCase()}`;
  
  if (alerts.length > 0) {
    const criticalAlerts = alerts.filter(a => a.type === 'critical').length;
    const warningAlerts = alerts.filter(a => a.type === 'warning').length;
    
    if (criticalAlerts > 0) {
      summary += ` with ${criticalAlerts} critical alert${criticalAlerts > 1 ? 's' : ''}`;
    }
    if (warningAlerts > 0) {
      summary += ` and ${warningAlerts} warning${warningAlerts > 1 ? 's' : ''}`;
    }
    summary += ' requiring immediate attention.';
  } else {
    summary += ' with no immediate concerns identified.';
  }

  return summary;
};

// Generate treatment recommendations based on risk assessment
export const generateRecommendations = (riskAssessment, patientData) => {
  const { riskLevel, alerts, symptoms } = riskAssessment;
  const recommendations = [];

  // Critical recommendations
  if (riskLevel === 'critical') {
    recommendations.push({
      priority: 'immediate',
      category: 'Emergency Care',
      action: 'Immediate medical evaluation and stabilization required',
      timeframe: 'Within 15 minutes'
    });
  }

  // Specific symptom-based recommendations
  if (symptoms.chestPain) {
    recommendations.push({
      priority: 'urgent',
      category: 'Cardiac Assessment',
      action: 'ECG, cardiac enzymes, chest X-ray',
      timeframe: 'Within 30 minutes'
    });
  }

  if (symptoms.breathlessness || symptoms.shortness) {
    recommendations.push({
      priority: 'urgent',
      category: 'Respiratory Assessment',
      action: 'Pulse oximetry, chest imaging, arterial blood gas if indicated',
      timeframe: 'Within 1 hour'
    });
  }

  if (symptoms.fever) {
    recommendations.push({
      priority: 'standard',
      category: 'Infection Workup',
      action: 'Blood cultures, complete blood count, urinalysis',
      timeframe: 'Within 2 hours'
    });
  }

  // General recommendations based on risk level
  if (riskLevel === 'high') {
    recommendations.push({
      priority: 'urgent',
      category: 'Monitoring',
      action: 'Continuous vital sign monitoring and frequent reassessment',
      timeframe: 'Ongoing'
    });
  } else if (riskLevel === 'medium') {
    recommendations.push({
      priority: 'standard',
      category: 'Follow-up',
      action: 'Regular monitoring and follow-up within 24-48 hours',
      timeframe: 'Within 48 hours'
    });
  } else {
    recommendations.push({
      priority: 'routine',
      category: 'Preventive Care',
      action: 'Routine follow-up and preventive care measures',
      timeframe: 'As scheduled'
    });
  }

  return recommendations;
};

// Calculate clinical scores (e.g., NEWS, MEWS)
export const calculateClinicalScores = (vitals) => {
  if (!vitals) return { news: 0, mews: 0 };

  let newsScore = 0;
  let mewsScore = 0;

  // NEWS (National Early Warning Score) calculation
  if (vitals.respiratoryRate) {
    const rr = parseFloat(vitals.respiratoryRate);
    if (rr <= 8) newsScore += 3;
    else if (rr <= 11) newsScore += 1;
    else if (rr <= 20) newsScore += 0;
    else if (rr <= 24) newsScore += 2;
    else newsScore += 3;
  }

  if (vitals.oxygenSaturation) {
    const spo2 = parseFloat(vitals.oxygenSaturation);
    if (spo2 <= 91) newsScore += 3;
    else if (spo2 <= 93) newsScore += 2;
    else if (spo2 <= 95) newsScore += 1;
    else newsScore += 0;
  }

  if (vitals.temperature) {
    const temp = parseFloat(vitals.temperature);
    const tempC = temp > 50 ? temp : (temp - 32) * 5/9; // Convert F to C if needed
    if (tempC <= 35) newsScore += 3;
    else if (tempC <= 36) newsScore += 1;
    else if (tempC <= 38) newsScore += 0;
    else if (tempC <= 39) newsScore += 1;
    else newsScore += 2;
  }

  if (vitals.bloodPressure?.systolic) {
    const sys = parseFloat(vitals.bloodPressure.systolic);
    if (sys <= 90) newsScore += 3;
    else if (sys <= 100) newsScore += 2;
    else if (sys <= 110) newsScore += 1;
    else if (sys <= 219) newsScore += 0;
    else newsScore += 3;
  }

  if (vitals.heartRate) {
    const hr = parseFloat(vitals.heartRate);
    if (hr <= 40) newsScore += 3;
    else if (hr <= 50) newsScore += 1;
    else if (hr <= 90) newsScore += 0;
    else if (hr <= 110) newsScore += 1;
    else if (hr <= 130) newsScore += 2;
    else newsScore += 3;
  }

  return {
    news: newsScore,
    mews: mewsScore,
    interpretation: getScoreInterpretation(newsScore)
  };
};

// Interpret clinical scores
const getScoreInterpretation = (newsScore) => {
  if (newsScore >= 7) {
    return {
      level: 'critical',
      action: 'Immediate medical review required',
      frequency: 'Continuous monitoring'
    };
  } else if (newsScore >= 5) {
    return {
      level: 'high',
      action: 'Urgent medical review within 1 hour',
      frequency: 'Monitor every 30 minutes'
    };
  } else if (newsScore >= 3) {
    return {
      level: 'medium',
      action: 'Medical review within 4-6 hours',
      frequency: 'Monitor every 1-2 hours'
    };
  } else {
    return {
      level: 'low',
      action: 'Routine monitoring',
      frequency: 'Monitor every 4-6 hours'
    };
  }
};

// Validate patient data completeness
export const validatePatientData = (patientData) => {
  const validation = {
    isValid: true,
    errors: [],
    warnings: [],
    completeness: 0
  };

  const requiredFields = ['firstName', 'lastName', 'dateOfBirth', 'gender'];
  const optionalFields = ['clinicalNotes', 'vitals', 'files', 'medicalHistory'];
  
  let completedFields = 0;
  const totalFields = requiredFields.length + optionalFields.length;

  // Check required fields
  requiredFields.forEach(field => {
    if (!patientData[field] || patientData[field].trim() === '') {
      validation.errors.push(`${field} is required`);
      validation.isValid = false;
    } else {
      completedFields++;
    }
  });

  // Check optional fields
  optionalFields.forEach(field => {
    if (patientData[field] && 
        ((typeof patientData[field] === 'string' && patientData[field].trim() !== '') ||
         (Array.isArray(patientData[field]) && patientData[field].length > 0) ||
         (typeof patientData[field] === 'object' && Object.keys(patientData[field]).length > 0))) {
      completedFields++;
    }
  });

  // Check vital signs completeness
  if (patientData.vitals) {
    const vitalFields = ['temperature', 'heartRate', 'bloodPressure', 'respiratoryRate', 'oxygenSaturation'];
    const completedVitals = vitalFields.filter(field => 
      patientData.vitals[field] && patientData.vitals[field] !== ''
    ).length;
    
    if (completedVitals < 3) {
      validation.warnings.push('Incomplete vital signs may affect analysis accuracy');
    }
  } else {
    validation.warnings.push('No vital signs provided - analysis will be limited');
  }

  validation.completeness = Math.round((completedFields / totalFields) * 100);

  return validation;
};