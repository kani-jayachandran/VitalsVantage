/**
 * Sample Healthcare Data for VitalsVantage
 * Provides realistic sample data for testing purposes
 */

// Sample patient data
export const samplePatients = [
  {
    id: 'VV001234',
    name: 'Sarah Johnson',
    age: 45,
    gender: 'Female',
    location: 'Rural County Hospital',
    admissionDate: '2024-01-28',
    riskLevel: 'Medium',
    vitals: {
      temperature: 101.2,
      heartRate: 88,
      bloodPressure: '140/90',
      oxygenSaturation: 96,
      respiratoryRate: 18
    },
    symptoms: ['Chest pain', 'Shortness of breath'],
    diagnosis: 'Hypertensive crisis with cardiac involvement',
    status: 'Under observation'
  },
  {
    id: 'VV001235',
    name: 'Michael Chen',
    age: 67,
    gender: 'Male',
    location: 'Pine Valley Clinic',
    admissionDate: '2024-01-28',
    riskLevel: 'High',
    vitals: {
      temperature: 98.6,
      heartRate: 110,
      bloodPressure: '180/110',
      oxygenSaturation: 92,
      respiratoryRate: 22
    },
    symptoms: ['Dizziness', 'Fatigue', 'Chest tightness'],
    diagnosis: 'Acute hypertensive episode',
    status: 'Critical monitoring'
  },
  {
    id: 'VV001236',
    name: 'Emma Rodriguez',
    age: 34,
    gender: 'Female',
    location: 'Riverside Medical Center',
    admissionDate: '2024-01-27',
    riskLevel: 'Low',
    vitals: {
      temperature: 99.1,
      heartRate: 72,
      bloodPressure: '118/78',
      oxygenSaturation: 98,
      respiratoryRate: 16
    },
    symptoms: ['Mild fever', 'Cough'],
    diagnosis: 'Upper respiratory infection',
    status: 'Stable'
  },
  {
    id: 'VV001237',
    name: 'Robert Williams',
    age: 58,
    gender: 'Male',
    location: 'Cedar Creek Hospital',
    admissionDate: '2024-01-27',
    riskLevel: 'Critical',
    vitals: {
      temperature: 103.8,
      heartRate: 125,
      bloodPressure: '90/60',
      oxygenSaturation: 88,
      respiratoryRate: 28
    },
    symptoms: ['High fever', 'Severe breathlessness', 'Confusion'],
    diagnosis: 'Septic shock with multi-organ involvement',
    status: 'ICU'
  },
  {
    id: 'VV001238',
    name: 'Lisa Thompson',
    age: 29,
    gender: 'Female',
    location: 'Millfield County Clinic',
    admissionDate: '2024-01-26',
    riskLevel: 'Low',
    vitals: {
      temperature: 98.4,
      heartRate: 68,
      bloodPressure: '110/70',
      oxygenSaturation: 99,
      respiratoryRate: 14
    },
    symptoms: ['Headache', 'Nausea'],
    diagnosis: 'Migraine with aura',
    status: 'Discharged'
  }
];

// Sample analysis results
export const sampleAnalyses = [
  {
    id: 'AN001',
    patientId: 'VV001234',
    timestamp: '2024-01-28T14:30:00Z',
    aiConfidence: 87,
    riskScore: 65,
    findings: [
      'Elevated blood pressure indicates hypertensive crisis',
      'Chest pain with cardiac risk factors requires immediate attention',
      'ECG shows signs of left ventricular strain'
    ],
    recommendations: [
      'Immediate IV antihypertensive therapy',
      'Cardiac enzyme monitoring',
      'Continuous cardiac monitoring',
      'Nephrology consultation if creatinine elevated'
    ],
    alerts: [
      { type: 'warning', message: 'Blood pressure critically elevated' },
      { type: 'info', message: 'Patient has history of hypertension' }
    ]
  },
  {
    id: 'AN002',
    patientId: 'VV001235',
    timestamp: '2024-01-28T16:45:00Z',
    aiConfidence: 92,
    riskScore: 78,
    findings: [
      'Severe hypertension with end-organ involvement',
      'Low oxygen saturation suggests pulmonary edema',
      'Tachycardia indicates cardiovascular stress'
    ],
    recommendations: [
      'Emergency antihypertensive protocol',
      'Chest X-ray to assess pulmonary edema',
      'Echocardiogram to evaluate cardiac function',
      'ICU admission for close monitoring'
    ],
    alerts: [
      { type: 'critical', message: 'Hypertensive emergency detected' },
      { type: 'warning', message: 'Oxygen saturation below normal' }
    ]
  }
];

// Dashboard statistics
export const dashboardStats = {
  totalPatients: 156,
  criticalCases: 8,
  todayAdmissions: 12,
  avgResponseTime: '4.2 min',
  aiAccuracy: '94.3%',
  systemUptime: '99.8%'
};

// Chart data for analytics
export const chartData = {
  dailyAdmissions: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Daily Admissions',
      data: [12, 19, 8, 15, 22, 18, 14],
      borderColor: 'rgb(14, 165, 233)',
      backgroundColor: 'rgba(14, 165, 233, 0.1)',
      tension: 0.4
    }]
  },
  riskDistribution: {
    labels: ['Low Risk', 'Medium Risk', 'High Risk', 'Critical'],
    datasets: [{
      data: [45, 35, 15, 5],
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',
        'rgba(251, 191, 36, 0.8)',
        'rgba(249, 115, 22, 0.8)',
        'rgba(239, 68, 68, 0.8)'
      ]
    }]
  },
  vitalsTrends: {
    labels: ['6h ago', '5h ago', '4h ago', '3h ago', '2h ago', '1h ago', 'Now'],
    datasets: [
      {
        label: 'Avg Heart Rate',
        data: [72, 75, 78, 82, 79, 76, 74],
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)'
      },
      {
        label: 'Avg Blood Pressure (Systolic)',
        data: [120, 125, 128, 135, 132, 128, 125],
        borderColor: 'rgb(14, 165, 233)',
        backgroundColor: 'rgba(14, 165, 233, 0.1)'
      }
    ]
  }
};

// Recent activities for dashboard
export const recentActivities = [
  {
    id: 1,
    type: 'admission',
    message: 'New patient admitted: Sarah Johnson (VV001234)',
    timestamp: '2 minutes ago',
    priority: 'medium'
  },
  {
    id: 2,
    type: 'alert',
    message: 'Critical alert: Michael Chen requires immediate attention',
    timestamp: '5 minutes ago',
    priority: 'critical'
  },
  {
    id: 3,
    type: 'analysis',
    message: 'AI analysis completed for Emma Rodriguez',
    timestamp: '8 minutes ago',
    priority: 'low'
  },
  {
    id: 4,
    type: 'discharge',
    message: 'Patient discharged: Lisa Thompson (VV001238)',
    timestamp: '15 minutes ago',
    priority: 'low'
  },
  {
    id: 5,
    type: 'system',
    message: 'System backup completed successfully',
    timestamp: '1 hour ago',
    priority: 'info'
  }
];

// System alerts
export const systemAlerts = [
  {
    id: 1,
    type: 'critical',
    title: 'High Risk Patient Alert',
    message: 'Patient Michael Chen (VV001235) requires immediate medical attention',
    timestamp: '2024-01-28T16:45:00Z',
    acknowledged: false
  },
  {
    id: 2,
    type: 'warning',
    title: 'Equipment Maintenance Due',
    message: 'X-ray machine #2 requires scheduled maintenance',
    timestamp: '2024-01-28T14:00:00Z',
    acknowledged: false
  },
  {
    id: 3,
    type: 'info',
    title: 'System Update Available',
    message: 'VitalsVantage v2.1.3 is available for installation',
    timestamp: '2024-01-28T10:00:00Z',
    acknowledged: true
  }
];

// Medical conditions and symptoms database
export const medicalDatabase = {
  conditions: [
    'Hypertension',
    'Diabetes Type 2',
    'Coronary Artery Disease',
    'Chronic Obstructive Pulmonary Disease',
    'Asthma',
    'Pneumonia',
    'Sepsis',
    'Acute Myocardial Infarction',
    'Stroke',
    'Kidney Disease'
  ],
  symptoms: [
    'Chest pain',
    'Shortness of breath',
    'Dizziness',
    'Fatigue',
    'Nausea',
    'Vomiting',
    'Fever',
    'Cough',
    'Headache',
    'Confusion'
  ],
  medications: [
    'Lisinopril',
    'Metformin',
    'Aspirin',
    'Atorvastatin',
    'Amlodipine',
    'Metoprolol',
    'Furosemide',
    'Insulin',
    'Albuterol',
    'Prednisone'
  ]
};

// Utility functions
export const getRiskColor = (riskLevel) => {
  switch (riskLevel?.toLowerCase()) {
    case 'critical':
      return 'text-red-600 bg-red-100';
    case 'high':
      return 'text-orange-600 bg-orange-100';
    case 'medium':
      return 'text-yellow-600 bg-yellow-100';
    case 'low':
      return 'text-green-600 bg-green-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
};

export const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'icu':
    case 'critical monitoring':
      return 'text-red-600 bg-red-100';
    case 'under observation':
      return 'text-yellow-600 bg-yellow-100';
    case 'stable':
      return 'text-green-600 bg-green-100';
    case 'discharged':
      return 'text-blue-600 bg-blue-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
};

export const getPriorityColor = (priority) => {
  switch (priority?.toLowerCase()) {
    case 'critical':
      return 'text-red-600';
    case 'high':
      return 'text-orange-600';
    case 'medium':
      return 'text-yellow-600';
    case 'low':
      return 'text-green-600';
    case 'info':
      return 'text-blue-600';
    default:
      return 'text-gray-600';
  }
};

// Generate random patient for testing
export const generateRandomPatient = () => {
  const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Lisa', 'Robert', 'Emma'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'];
  const locations = ['Rural County Hospital', 'Pine Valley Clinic', 'Cedar Creek Hospital', 'Riverside Medical'];
  const riskLevels = ['Low', 'Medium', 'High'];
  
  const randomChoice = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  
  return {
    id: `VV${String(randomInt(100000, 999999))}`,
    name: `${randomChoice(firstNames)} ${randomChoice(lastNames)}`,
    age: randomInt(18, 85),
    gender: randomChoice(['Male', 'Female']),
    location: randomChoice(locations),
    admissionDate: new Date().toISOString().split('T')[0],
    riskLevel: randomChoice(riskLevels),
    vitals: {
      temperature: (96 + Math.random() * 8).toFixed(1),
      heartRate: randomInt(60, 120),
      bloodPressure: `${randomInt(90, 180)}/${randomInt(60, 110)}`,
      oxygenSaturation: randomInt(88, 100),
      respiratoryRate: randomInt(12, 30)
    },
    symptoms: randomChoice([
      ['Fever', 'Cough'],
      ['Chest pain', 'Shortness of breath'],
      ['Dizziness', 'Fatigue'],
      ['Headache', 'Nausea']
    ]),
    status: randomChoice(['Stable', 'Under observation', 'Critical monitoring'])
  };
};