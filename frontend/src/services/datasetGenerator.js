/**
 * Synthetic Healthcare Dataset Generator for VitalsVantage
 * Generates realistic patient data without using real patient information
 */

// Sample data pools for realistic generation
const FIRST_NAMES = {
  male: ['James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph', 'Thomas', 'Christopher', 'Charles', 'Daniel', 'Matthew', 'Anthony', 'Mark', 'Donald', 'Steven', 'Paul', 'Andrew', 'Joshua'],
  female: ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen', 'Nancy', 'Lisa', 'Betty', 'Helen', 'Sandra', 'Donna', 'Carol', 'Ruth', 'Sharon', 'Michelle']
};

const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris'];

const LOCATIONS = [
  { type: 'rural', name: 'Millfield County' },
  { type: 'rural', name: 'Pine Valley' },
  { type: 'rural', name: 'Cedar Creek' },
  { type: 'rural', name: 'Oakwood Township' },
  { type: 'rural', name: 'Riverside County' },
  { type: 'semi-urban', name: 'Springfield' },
  { type: 'semi-urban', name: 'Brookside' },
  { type: 'semi-urban', name: 'Hillcrest' },
  { type: 'semi-urban', name: 'Meadowbrook' },
  { type: 'semi-urban', name: 'Fairview' }
];

const ALLERGIES = ['None', 'Penicillin', 'Sulfa drugs', 'Aspirin', 'Iodine', 'Latex', 'Shellfish', 'Nuts', 'Eggs', 'Dairy'];

// Utility functions
const randomChoice = (array) => array[Math.floor(Math.random() * array.length)];
const randomBool = (probability = 0.5) => Math.random() < probability;
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min, max, decimals = 1) => parseFloat((Math.random() * (max - min) + min).toFixed(decimals));

// Generate correlated symptoms based on medical conditions
const generateCorrelatedSymptoms = (medicalHistory, age) => {
  const symptoms = {
    fever: false,
    cough: false,
    chestPain: false,
    breathlessness: false,
    dizziness: false,
    fatigue: false,
    nausea: false
  };

  // Base probability increases with age
  const ageFactor = age > 65 ? 1.5 : age > 50 ? 1.2 : 1.0;

  // Cardiac history correlations
  if (medicalHistory.cardiacHistory) {
    symptoms.chestPain = randomBool(0.4 * ageFactor);
    symptoms.breathlessness = randomBool(0.5 * ageFactor);
    symptoms.fatigue = randomBool(0.6 * ageFactor);
    symptoms.dizziness = randomBool(0.3 * ageFactor);
  }

  // Diabetes correlations
  if (medicalHistory.diabetes) {
    symptoms.fatigue = randomBool(0.4 * ageFactor);
    symptoms.dizziness = randomBool(0.3 * ageFactor);
    symptoms.nausea = randomBool(0.2 * ageFactor);
  }

  // Hypertension correlations
  if (medicalHistory.hypertension) {
    symptoms.dizziness = randomBool(0.4 * ageFactor);
    symptoms.fatigue = randomBool(0.3 * ageFactor);
  }

  // Asthma correlations
  if (medicalHistory.asthma) {
    symptoms.cough = randomBool(0.6 * ageFactor);
    symptoms.breathlessness = randomBool(0.7 * ageFactor);
  }

  // Smoking correlations
  if (medicalHistory.smoking) {
    symptoms.cough = randomBool(0.5 * ageFactor);
    symptoms.breathlessness = randomBool(0.4 * ageFactor);
  }

  // Random symptoms for healthy patients
  if (!Object.values(medicalHistory).some(condition => condition)) {
    symptoms.fever = randomBool(0.1);
    symptoms.cough = randomBool(0.15);
    symptoms.fatigue = randomBool(0.2);
  }

  // Infectious disease patterns
  if (symptoms.fever || randomBool(0.1)) {
    symptoms.fever = true;
    symptoms.cough = randomBool(0.6);
    symptoms.fatigue = randomBool(0.8);
    symptoms.nausea = randomBool(0.3);
  }

  return symptoms;
};

// Generate realistic vital signs based on conditions
const generateVitalSigns = (medicalHistory, symptoms, age, gender) => {
  let temperature = randomFloat(97.0, 99.5);
  let heartRate = randomInt(60, 100);
  let systolic = randomInt(110, 130);
  let diastolic = randomInt(70, 85);
  let oxygenSaturation = randomInt(96, 100);
  let respiratoryRate = randomInt(12, 20);
  let bloodSugar = randomInt(80, 120);

  // Adjust for medical conditions
  if (medicalHistory.hypertension) {
    systolic += randomInt(20, 50);
    diastolic += randomInt(10, 25);
  }

  if (medicalHistory.diabetes) {
    bloodSugar += randomInt(30, 100);
  }

  if (medicalHistory.cardiacHistory) {
    heartRate += randomInt(10, 30);
    if (randomBool(0.3)) {
      oxygenSaturation -= randomInt(2, 8);
    }
  }

  if (medicalHistory.asthma && symptoms.breathlessness) {
    oxygenSaturation -= randomInt(3, 10);
    respiratoryRate += randomInt(5, 12);
  }

  // Adjust for symptoms
  if (symptoms.fever) {
    temperature = randomFloat(100.4, 104.0);
    heartRate += randomInt(10, 20);
    respiratoryRate += randomInt(2, 6);
  }

  if (symptoms.chestPain) {
    heartRate += randomInt(15, 35);
    systolic += randomInt(10, 30);
  }

  if (symptoms.breathlessness) {
    respiratoryRate += randomInt(8, 15);
    oxygenSaturation -= randomInt(2, 8);
  }

  // Age adjustments
  if (age > 65) {
    systolic += randomInt(5, 15);
    heartRate += randomInt(5, 10);
  }

  // Gender adjustments
  if (gender === 'female') {
    heartRate += randomInt(2, 8);
  }

  // Ensure realistic ranges
  temperature = Math.max(95.0, Math.min(108.0, temperature));
  heartRate = Math.max(40, Math.min(180, heartRate));
  systolic = Math.max(80, Math.min(220, systolic));
  diastolic = Math.max(50, Math.min(130, diastolic));
  oxygenSaturation = Math.max(70, Math.min(100, oxygenSaturation));
  respiratoryRate = Math.max(8, Math.min(40, respiratoryRate));
  bloodSugar = Math.max(50, Math.min(400, bloodSugar));

  return {
    temperature: parseFloat(temperature.toFixed(1)),
    heartRate,
    bloodPressureSys: systolic,
    bloodPressureDia: diastolic,
    oxygenSaturation,
    respiratoryRate,
    bloodSugar
  };
};

// Generate lab values based on conditions
const generateLabValues = (medicalHistory, age, gender) => {
  let hemoglobin = gender === 'male' ? randomFloat(13.5, 17.5) : randomFloat(12.0, 15.5);
  let wbcCount = randomFloat(4.5, 11.0);
  let plateletCount = randomInt(150, 450);
  let crpLevel = randomFloat(0.1, 3.0);

  // Adjust for conditions
  if (medicalHistory.diabetes) {
    crpLevel += randomFloat(1.0, 5.0);
  }

  if (medicalHistory.cardiacHistory) {
    crpLevel += randomFloat(2.0, 8.0);
  }

  // Age adjustments
  if (age > 65) {
    hemoglobin -= randomFloat(0.5, 1.5);
    wbcCount += randomFloat(0.5, 2.0);
  }

  // Smoking effects
  if (medicalHistory.smoking) {
    wbcCount += randomFloat(1.0, 3.0);
    crpLevel += randomFloat(1.0, 4.0);
  }

  return {
    hemoglobin: parseFloat(hemoglobin.toFixed(1)),
    wbcCount: parseFloat(wbcCount.toFixed(1)),
    plateletCount,
    crpLevel: parseFloat(crpLevel.toFixed(1))
  };
};

// Generate medical history with realistic correlations
const generateMedicalHistory = (age, gender) => {
  const history = {
    diabetes: false,
    hypertension: false,
    asthma: false,
    cardiacHistory: false,
    smoking: false,
    allergies: randomChoice(ALLERGIES)
  };

  // Age-based probabilities
  const ageFactor = age / 100;
  
  history.hypertension = randomBool(Math.min(0.6, ageFactor * 1.2));
  history.diabetes = randomBool(Math.min(0.4, ageFactor * 0.8));
  history.cardiacHistory = randomBool(Math.min(0.3, ageFactor * 0.7));
  history.asthma = randomBool(0.1);
  history.smoking = randomBool(gender === 'male' ? 0.25 : 0.18);

  // Correlations
  if (history.diabetes) {
    history.hypertension = randomBool(0.7) || history.hypertension;
    history.cardiacHistory = randomBool(0.4) || history.cardiacHistory;
  }

  if (history.hypertension) {
    history.cardiacHistory = randomBool(0.3) || history.cardiacHistory;
  }

  return history;
};

// Generate a single synthetic patient
const generatePatient = (id) => {
  const gender = randomChoice(['male', 'female']);
  const age = randomInt(18, 85);
  const location = randomChoice(LOCATIONS);
  
  // Generate visit date within last 30 days
  const visitDate = new Date();
  visitDate.setDate(visitDate.getDate() - randomInt(0, 30));

  const medicalHistory = generateMedicalHistory(age, gender);
  const symptoms = generateCorrelatedSymptoms(medicalHistory, age);
  const observations = generateVitalSigns(medicalHistory, symptoms, age, gender);
  const labSummary = generateLabValues(medicalHistory, age, gender);

  return {
    patientId: `VV${String(id).padStart(6, '0')}`,
    name: `${randomChoice(FIRST_NAMES[gender])} ${randomChoice(LAST_NAMES)}`,
    age,
    gender,
    location: location.name,
    locationType: location.type,
    visitDate: visitDate.toISOString().split('T')[0],
    symptoms,
    observations,
    medicalHistory,
    labSummary,
    generatedAt: new Date().toISOString()
  };
};

// Generate complete dataset
export const generateSyntheticDataset = (count = 200) => {
  console.log(`🔬 Generating ${count} synthetic patient records...`);
  
  const dataset = [];
  for (let i = 1; i <= count; i++) {
    dataset.push(generatePatient(i));
  }

  console.log(`✅ Generated ${dataset.length} synthetic patients`);
  return dataset;
};

// Save dataset to localStorage
export const saveDatasetToStorage = (dataset) => {
  try {
    localStorage.setItem('vitalsvantage_synthetic_dataset', JSON.stringify({
      dataset,
      generatedAt: new Date().toISOString(),
      version: '1.0.0',
      count: dataset.length
    }));
    console.log(`💾 Saved ${dataset.length} patients to localStorage`);
    return true;
  } catch (error) {
    console.error('Failed to save dataset:', error);
    return false;
  }
};

// Load dataset from localStorage
export const loadDatasetFromStorage = () => {
  try {
    const stored = localStorage.getItem('vitalsvantage_synthetic_dataset');
    if (stored) {
      const data = JSON.parse(stored);
      console.log(`📂 Loaded ${data.count} patients from localStorage`);
      return data.dataset;
    }
    return null;
  } catch (error) {
    console.error('Failed to load dataset:', error);
    return null;
  }
};

// Generate and save new dataset
export const generateAndSaveDataset = (count = 200) => {
  const dataset = generateSyntheticDataset(count);
  saveDatasetToStorage(dataset);
  return dataset;
};

// Get or generate dataset
export const getDataset = (forceRegenerate = false) => {
  if (!forceRegenerate) {
    const existing = loadDatasetFromStorage();
    if (existing && existing.length > 0) {
      return existing;
    }
  }
  
  return generateAndSaveDataset();
};