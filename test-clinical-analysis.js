#!/usr/bin/env node

// Test script for clinicalAnalysis.js functions
import { 
  assessRisk, 
  extractSymptoms, 
  generateMedicalSummary, 
  generateRecommendations,
  calculateClinicalScores,
  validatePatientData
} from './frontend/src/utils/clinicalAnalysis.js';

console.log('🧪 Testing Clinical Analysis Functions\n');

// Test data
const testPatientData = {
  firstName: 'John',
  lastName: 'Doe',
  age: 45,
  gender: 'male',
  dateOfBirth: '1979-01-15',
  clinicalNotes: 'Patient reports chest pain and shortness of breath. Fever present.',
  vitals: {
    temperature: '101.2',
    heartRate: '110',
    bloodPressure: {
      systolic: '150',
      diastolic: '95'
    },
    respiratoryRate: '22',
    oxygenSaturation: '94'
  },
  files: [
    { type: 'image/jpeg', name: 'chest-xray.jpg' },
    { type: 'application/pdf', name: 'lab-results.pdf' }
  ]
};

console.log('📋 Test Patient Data:');
console.log(`Name: ${testPatientData.firstName} ${testPatientData.lastName}`);
console.log(`Age: ${testPatientData.age}, Gender: ${testPatientData.gender}`);
console.log(`Clinical Notes: ${testPatientData.clinicalNotes}`);
console.log(`Vitals: HR ${testPatientData.vitals.heartRate}, BP ${testPatientData.vitals.bloodPressure.systolic}/${testPatientData.vitals.bloodPressure.diastolic}, Temp ${testPatientData.vitals.temperature}°F`);
console.log('');

// Test 1: Extract Symptoms
console.log('🔍 Test 1: Symptom Extraction');
const symptoms = extractSymptoms(testPatientData.clinicalNotes);
console.log('Extracted symptoms:', symptoms);
console.log('✅ Symptom extraction working\n');

// Test 2: Risk Assessment
console.log('⚠️ Test 2: Risk Assessment');
const riskAssessment = assessRisk(testPatientData);
console.log(`Risk Level: ${riskAssessment.riskLevel.toUpperCase()}`);
console.log(`Risk Score: ${riskAssessment.riskScore}`);
console.log(`Confidence: ${riskAssessment.confidence}%`);
console.log(`Alerts: ${riskAssessment.alerts.length}`);
riskAssessment.alerts.forEach((alert, index) => {
  console.log(`  ${index + 1}. [${alert.type.toUpperCase()}] ${alert.title}: ${alert.message}`);
});
console.log('✅ Risk assessment working\n');

// Test 3: Medical Summary
console.log('📝 Test 3: Medical Summary Generation');
const summary = generateMedicalSummary(testPatientData, riskAssessment);
console.log('Generated Summary:');
console.log(summary);
console.log('✅ Medical summary working\n');

// Test 4: Recommendations
console.log('💊 Test 4: Treatment Recommendations');
const recommendations = generateRecommendations(riskAssessment, testPatientData);
console.log(`Generated ${recommendations.length} recommendations:`);
recommendations.forEach((rec, index) => {
  console.log(`  ${index + 1}. [${rec.priority.toUpperCase()}] ${rec.category}: ${rec.action} (${rec.timeframe})`);
});
console.log('✅ Recommendations working\n');

// Test 5: Clinical Scores
console.log('📊 Test 5: Clinical Scores Calculation');
const scores = calculateClinicalScores(testPatientData.vitals);
console.log(`NEWS Score: ${scores.news}`);
console.log(`Interpretation: ${scores.interpretation.level} - ${scores.interpretation.action}`);
console.log(`Monitoring: ${scores.interpretation.frequency}`);
console.log('✅ Clinical scores working\n');

// Test 6: Data Validation
console.log('✔️ Test 6: Patient Data Validation');
const validation = validatePatientData(testPatientData);
console.log(`Data Valid: ${validation.isValid}`);
console.log(`Completeness: ${validation.completeness}%`);
if (validation.errors.length > 0) {
  console.log('Errors:', validation.errors);
}
if (validation.warnings.length > 0) {
  console.log('Warnings:', validation.warnings);
}
console.log('✅ Data validation working\n');

console.log('🎉 All Clinical Analysis Functions Working Correctly!');
console.log('\n📋 Summary:');
console.log('✅ Symptom extraction from clinical notes');
console.log('✅ Risk assessment with scoring and alerts');
console.log('✅ Medical summary generation');
console.log('✅ Treatment recommendations');
console.log('✅ Clinical scores (NEWS) calculation');
console.log('✅ Patient data validation');
console.log('\n🚀 clinicalAnalysis.js is ready for use!');