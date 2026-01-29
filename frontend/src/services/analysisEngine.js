/**
 * Rule-Based Analysis Engine for VitalsVantage
 * Performs intelligent analysis on synthetic healthcare data
 */

// Risk classification rules
export const classifyRisk = (patient) => {
  const { symptoms, observations, medicalHistory, age } = patient;
  
  let riskScore = 0;
  let riskLevel = 'low';
  let alerts = [];
  let reasoning = [];

  // High Risk Conditions (Critical)
  if (observations.oxygenSaturation < 92) {
    riskScore += 40;
    alerts.push({
      type: 'critical',
      message: 'Severe Hypoxemia',
      detail: `Oxygen saturation ${observations.oxygenSaturation}% is critically low`
    });
    reasoning.push('Critical hypoxemia detected');
  }

  if (symptoms.chestPain) {
    riskScore += 35;
    alerts.push({
      type: 'warning',
      message: 'Chest Pain Alert',
      detail: 'Patient reports chest pain - cardiac evaluation needed'
    });
    reasoning.push('Chest pain requires immediate assessment');
  }

  if (observations.temperature > 103) {
    riskScore += 30;
    alerts.push({
      type: 'critical',
      message: 'High Fever',
      detail: `Temperature ${observations.temperature}°F indicates severe infection`
    });
    reasoning.push('High fever suggests serious infection');
  }

  if (observations.bloodPressureSys > 170 || observations.bloodPressureDia > 110) {
    riskScore += 35;
    alerts.push({
      type: 'critical',
      message: 'Hypertensive Crisis',
      detail: `BP ${observations.bloodPressureSys}/${observations.bloodPressureDia} mmHg is dangerously high`
    });
    reasoning.push('Hypertensive crisis requires immediate intervention');
  }

  // Medium Risk Conditions
  if (symptoms.fever && observations.temperature > 100.4) {
    riskScore += 20;
    alerts.push({
      type: 'warning',
      message: 'Fever Alert',
      detail: `Temperature ${observations.temperature}°F indicates infection`
    });
    reasoning.push('Fever suggests infectious process');
  }

  if (observations.bloodSugar > 150) {
    riskScore += 15;
    alerts.push({
      type: 'info',
      message: 'Elevated Blood Sugar',
      detail: `Blood glucose ${observations.bloodSugar} mg/dL is elevated`
    });
    reasoning.push('Hyperglycemia needs monitoring');
  }

  if (observations.bloodPressureSys > 140 || observations.bloodPressureDia > 90) {
    riskScore += 20;
    alerts.push({
      type: 'warning',
      message: 'Hypertension',
      detail: `BP ${observations.bloodPressureSys}/${observations.bloodPressureDia} mmHg is elevated`
    });
    reasoning.push('Hypertension requires management');
  }

  if (observations.respiratoryRate > 24) {
    riskScore += 25;
    alerts.push({
      type: 'warning',
      message: 'Respiratory Distress',
      detail: `Respiratory rate ${observations.respiratoryRate}/min is elevated`
    });
    reasoning.push('Tachypnea indicates respiratory compromise');
  }

  // Additional risk factors
  if (symptoms.breathlessness) {
    riskScore += 15;
    alerts.push({
      type: 'info',
      message: 'Dyspnea',
      detail: 'Patient reports difficulty breathing'
    });
    reasoning.push('Shortness of breath needs evaluation');
  }

  if (observations.heartRate > 120) {
    riskScore += 20;
    alerts.push({
      type: 'warning',
      message: 'Tachycardia',
      detail: `Heart rate ${observations.heartRate} bpm is elevated`
    });
    reasoning.push('Rapid heart rate suggests stress response');
  }

  if (observations.heartRate < 50) {
    riskScore += 25;
    alerts.push({
      type: 'warning',
      message: 'Bradycardia',
      detail: `Heart rate ${observations.heartRate} bpm is too low`
    });
    reasoning.push('Slow heart rate may indicate conduction issues');
  }

  // Age-based risk adjustments
  if (age > 75) {
    riskScore += 10;
    reasoning.push('Advanced age increases overall risk');
  } else if (age > 65) {
    riskScore += 5;
    reasoning.push('Elderly patient requires closer monitoring');
  }

  // Medical history risk factors
  if (medicalHistory.cardiacHistory && (symptoms.chestPain || symptoms.breathlessness)) {
    riskScore += 25;
    alerts.push({
      type: 'warning',
      message: 'Cardiac History Alert',
      detail: 'Patient with cardiac history presenting with concerning symptoms'
    });
    reasoning.push('Cardiac history with symptoms increases risk');
  }

  if (medicalHistory.diabetes && observations.bloodSugar > 200) {
    riskScore += 20;
    alerts.push({
      type: 'warning',
      message: 'Diabetic Crisis Risk',
      detail: 'Severe hyperglycemia in diabetic patient'
    });
    reasoning.push('Diabetic patient with severe hyperglycemia');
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
    confidence: Math.min(95, 70 + (alerts.length * 5))
  };
};

// Generate medical summary
export const generateMedicalSummary = (patient) => {
  const { name, age, gender, symptoms, observations, medicalHistory, labSummary } = patient;
  const analysis = classifyRisk(patient);
  
  let summary = `${name} is a ${age}-year-old ${gender} patient `;
  
  // Location context
  if (patient.locationType === 'rural') {
    summary += `from a rural area `;
  }
  
  summary += `presenting for evaluation. `;

  // Symptoms
  const activeSymptoms = Object.entries(symptoms)
    .filter(([_, value]) => value)
    .map(([symptom, _]) => symptom.replace(/([A-Z])/g, ' $1').toLowerCase());
  
  if (activeSymptoms.length > 0) {
    summary += `Patient reports ${activeSymptoms.join(', ')}. `;
  } else {
    summary += `Patient denies acute symptoms. `;
  }

  // Vital signs
  summary += `Vital signs show temperature ${observations.temperature}°F, `;
  summary += `heart rate ${observations.heartRate} bpm, `;
  summary += `blood pressure ${observations.bloodPressureSys}/${observations.bloodPressureDia} mmHg, `;
  summary += `respiratory rate ${observations.respiratoryRate}/min, `;
  summary += `and oxygen saturation ${observations.oxygenSaturation}%. `;

  // Medical history
  const conditions = Object.entries(medicalHistory)
    .filter(([key, value]) => value && key !== 'allergies')
    .map(([condition, _]) => condition.replace(/([A-Z])/g, ' $1').toLowerCase());
  
  if (conditions.length > 0) {
    summary += `Medical history is significant for ${conditions.join(', ')}. `;
  }

  // Lab findings
  if (labSummary.crpLevel > 3.0) {
    summary += `Laboratory studies show elevated inflammatory markers. `;
  }
  
  if (labSummary.hemoglobin < 12.0) {
    summary += `Hemoglobin is low at ${labSummary.hemoglobin} g/dL. `;
  }

  // Risk assessment
  summary += `Overall risk assessment is ${analysis.riskLevel.toUpperCase()}. `;
  
  if (analysis.alerts.length > 0) {
    const criticalAlerts = analysis.alerts.filter(a => a.type === 'critical');
    if (criticalAlerts.length > 0) {
      summary += `CRITICAL ALERTS: ${criticalAlerts.map(a => a.message).join(', ')}. `;
    }
  }

  // Recommendations
  switch (analysis.riskLevel) {
    case 'critical':
      summary += `Immediate medical intervention required. Consider emergency department evaluation.`;
      break;
    case 'high':
      summary += `Urgent medical attention needed. Close monitoring and prompt treatment indicated.`;
      break;
    case 'medium':
      summary += `Medical evaluation recommended. Monitor closely and follow up as needed.`;
      break;
    default:
      summary += `Routine care appropriate. Continue current management and regular follow-up.`;
  }

  return summary;
};

// Analyze dataset trends
export const analyzeDatasetTrends = (dataset) => {
  if (!dataset || dataset.length === 0) {
    return null;
  }

  // Calculate average vitals
  const avgVitals = {
    temperature: 0,
    heartRate: 0,
    bloodPressureSys: 0,
    bloodPressureDia: 0,
    oxygenSaturation: 0,
    respiratoryRate: 0,
    bloodSugar: 0
  };

  // Risk distribution
  const riskDistribution = { low: 0, medium: 0, high: 0, critical: 0 };

  // Symptom frequency
  const symptomCounts = {
    fever: 0,
    cough: 0,
    chestPain: 0,
    breathlessness: 0,
    dizziness: 0,
    fatigue: 0,
    nausea: 0
  };

  // Daily visit trends
  const visitTrends = {};

  // Age distribution
  const ageGroups = { '18-30': 0, '31-50': 0, '51-65': 0, '65+': 0 };

  // Location distribution
  const locationTypes = { rural: 0, 'semi-urban': 0 };

  dataset.forEach(patient => {
    // Analyze risk
    const analysis = classifyRisk(patient);
    riskDistribution[analysis.riskLevel]++;

    // Sum vitals
    Object.keys(avgVitals).forEach(vital => {
      avgVitals[vital] += patient.observations[vital];
    });

    // Count symptoms
    Object.entries(patient.symptoms).forEach(([symptom, present]) => {
      if (present) symptomCounts[symptom]++;
    });

    // Visit trends
    const visitDate = patient.visitDate;
    visitTrends[visitDate] = (visitTrends[visitDate] || 0) + 1;

    // Age groups
    if (patient.age <= 30) ageGroups['18-30']++;
    else if (patient.age <= 50) ageGroups['31-50']++;
    else if (patient.age <= 65) ageGroups['51-65']++;
    else ageGroups['65+']++;

    // Location types
    locationTypes[patient.locationType]++;
  });

  // Calculate averages
  Object.keys(avgVitals).forEach(vital => {
    avgVitals[vital] = parseFloat((avgVitals[vital] / dataset.length).toFixed(1));
  });

  // Top symptoms
  const topSymptoms = Object.entries(symptomCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .map(([symptom, count]) => ({
      symptom: symptom.replace(/([A-Z])/g, ' $1').toLowerCase(),
      count,
      percentage: parseFloat(((count / dataset.length) * 100).toFixed(1))
    }));

  // Daily trends (last 30 days)
  const dailyTrends = Object.entries(visitTrends)
    .sort(([a], [b]) => new Date(a) - new Date(b))
    .map(([date, count]) => ({ date, count }));

  return {
    totalPatients: dataset.length,
    avgVitals,
    riskDistribution,
    topSymptoms,
    dailyTrends,
    ageGroups,
    locationTypes,
    generatedAt: new Date().toISOString()
  };
};

// Generate alerts for a patient
export const generateAlerts = (patient) => {
  const analysis = classifyRisk(patient);
  return analysis.alerts;
};

// Batch analyze multiple patients
export const batchAnalyzePatients = (patients) => {
  return patients.map(patient => ({
    ...patient,
    analysis: classifyRisk(patient),
    summary: generateMedicalSummary(patient),
    alerts: generateAlerts(patient)
  }));
};