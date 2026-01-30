import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft,
  Brain,
  FileText,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  TrendingUp,
  Stethoscope,
  Eye,
  Download
} from 'lucide-react'
import { sampleAnalyses, samplePatients } from '../services/fakeData'
import { getAnalysisById } from '../services/simulatedUpload'
import toast from 'react-hot-toast'

const AnalysisPage = () => {
  const { id } = useParams()
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        // First try to get from simulated upload service
        let analysisData = getAnalysisById(id)
        
        if (analysisData) {
          // Convert simulated analysis to expected format
          const convertedAnalysis = convertSimulatedAnalysis(analysisData)
          setAnalysis(convertedAnalysis)
        } else {
          // Fallback to mock data
          createMockAnalysis()
        }
      } catch (error) {
        console.error('Error fetching analysis:', error)
        createMockAnalysis()
      } finally {
        setLoading(false)
      }
    }

    // Convert simulated analysis format to expected format
    const convertSimulatedAnalysis = (simData) => {
      return {
        _id: simData.id,
        analysisId: simData.id,
        status: 'completed',
        patientId: {
          _id: simData.patientId,
          patientId: simData.patientId,
          firstName: simData.patientData?.firstName || simData.patientName?.split(' ')[0] || 'Unknown',
          lastName: simData.patientData?.lastName || simData.patientName?.split(' ')[1] || 'Patient',
          dateOfBirth: simData.patientData?.dateOfBirth || '1980-01-01',
          gender: simData.patientData?.gender || 'unknown',
          uploadedBy: {
            firstName: 'VitalsVantage',
            lastName: 'System',
            email: 'system@vitalsvantage.com'
          }
        },
        results: {
          imageAnalysis: {
            findings: simData.findings || [],
            abnormalities: simData.riskLevel === 'Critical' ? ['Critical findings detected'] : 
                          simData.riskLevel === 'High' ? ['Significant abnormalities noted'] : [],
            confidence: simData.aiConfidence / 100 || 0.85,
            riskScore: simData.riskScore / 100 || 0.45,
            recommendations: simData.recommendations || []
          },
          labAnalysis: {
            abnormalValues: generateLabValues(simData),
            criticalFlags: simData.alerts?.filter(a => a.type === 'critical').map(a => a.message) || [],
            summary: generateLabSummary(simData)
          },
          clinicalAnalysis: {
            keyFindings: simData.findings || [],
            symptoms: extractSymptoms(simData),
            possibleDiagnoses: [{
              diagnosis: generateDiagnosis(simData),
              confidence: simData.aiConfidence / 100 || 0.75,
              reasoning: `Clinical presentation consistent with analysis findings`
            }],
            riskFactors: generateRiskFactors(simData)
          },
          overallAssessment: {
            riskLevel: simData.riskLevel?.toLowerCase() || 'medium',
            confidence: simData.aiConfidence / 100 || 0.80,
            urgency: simData.riskLevel === 'Critical' ? 'immediate' : 
                    simData.riskLevel === 'High' ? 'urgent' : 'routine',
            recommendations: simData.recommendations || [],
            followUpRequired: true,
            explanation: `AI analysis indicates ${simData.riskLevel?.toLowerCase() || 'moderate'} risk level based on patient data and clinical findings.`
          }
        },
        aiAgent: {
          taskPlanner: {
            tasks: [
              { task: 'Data validation', status: 'completed', confidence: 0.95 },
              { task: 'Risk assessment', status: 'completed', confidence: simData.aiConfidence / 100 || 0.85 },
              { task: 'Recommendation generation', status: 'completed', confidence: 0.90 }
            ]
          }
        },
        createdAt: simData.timestamp || new Date().toISOString(),
        updatedAt: simData.timestamp || new Date().toISOString()
      }
    }

    // Helper functions for data conversion
    const generateLabValues = (simData) => {
      const values = []
      if (simData.patientData?.vitals?.heartRate) {
        const hr = parseInt(simData.patientData.vitals.heartRate)
        if (hr > 100 || hr < 60) {
          values.push({
            parameter: 'Heart Rate',
            value: `${hr} bpm`,
            normalRange: '60-100 bpm',
            severity: hr > 120 || hr < 50 ? 'severe' : 'moderate'
          })
        }
      }
      if (simData.patientData?.vitals?.temperature) {
        const temp = parseFloat(simData.patientData.vitals.temperature)
        if (temp > 99.5) {
          values.push({
            parameter: 'Temperature',
            value: `${temp}°F`,
            normalRange: '97.0-99.5°F',
            severity: temp > 101 ? 'severe' : 'moderate'
          })
        }
      }
      return values
    }

    const generateLabSummary = (simData) => {
      if (simData.riskLevel === 'Critical') {
        return 'Critical abnormalities detected requiring immediate intervention.'
      } else if (simData.riskLevel === 'High') {
        return 'Significant abnormalities noted requiring prompt medical attention.'
      } else {
        return 'Vital signs and parameters within acceptable ranges.'
      }
    }

    const extractSymptoms = (simData) => {
      const symptoms = []
      if (simData.patientData?.clinicalNotes) {
        const notes = simData.patientData.clinicalNotes.toLowerCase()
        if (notes.includes('chest pain')) symptoms.push('Chest pain')
        if (notes.includes('shortness of breath') || notes.includes('dyspnea')) symptoms.push('Shortness of breath')
        if (notes.includes('dizziness')) symptoms.push('Dizziness')
        if (notes.includes('fatigue')) symptoms.push('Fatigue')
        if (notes.includes('nausea')) symptoms.push('Nausea')
        if (notes.includes('fever')) symptoms.push('Fever')
      }
      return symptoms.length > 0 ? symptoms : ['General symptoms as documented']
    }

    const generateDiagnosis = (simData) => {
      if (simData.riskLevel === 'Critical') {
        return 'Critical condition requiring immediate intervention'
      } else if (simData.riskLevel === 'High') {
        return 'High-risk condition requiring prompt medical attention'
      } else if (simData.riskLevel === 'Medium') {
        return 'Moderate risk condition with monitoring required'
      } else {
        return 'Low-risk condition with routine follow-up'
      }
    }

    const generateRiskFactors = (simData) => {
      const factors = []
      if (simData.patientData?.age && simData.patientData.age > 65) {
        factors.push('Advanced age')
      }
      if (simData.patientData?.vitals?.bloodPressure?.systolic > 140) {
        factors.push('Hypertension')
      }
      if (simData.patientData?.clinicalNotes?.toLowerCase().includes('diabetes')) {
        factors.push('Diabetes mellitus')
      }
      return factors.length > 0 ? factors : ['Standard risk factors for age group']
    }

    const createMockAnalysis = () => {
      // Find analysis from fake data or create a mock one
      let mockAnalysis = sampleAnalyses.find(a => a.id === id)
      
      if (!mockAnalysis) {
        // Create a mock analysis for testing
        const patient = samplePatients[0] // Use first patient as default
        mockAnalysis = {
          _id: 'analysis-1',
          analysisId: id,
          status: 'completed',
          patientId: {
            _id: 'patient-1',
            patientId: patient.id,
            firstName: patient.name.split(' ')[0],
            lastName: patient.name.split(' ')[1] || 'Patient',
            dateOfBirth: '1975-03-15',
            gender: patient.gender.toLowerCase(),
            uploadedBy: {
              firstName: 'Dr. Sarah',
              lastName: 'Johnson',
              email: 'doctor@vitalsvantage.com'
            }
          },
          results: {
            imageAnalysis: {
              findings: [
                'Chest X-ray shows clear lung fields',
                'Heart size within normal limits',
                'No acute cardiopulmonary abnormalities',
                'Diaphragms are intact and well-positioned'
              ],
              abnormalities: patient.riskLevel === 'Critical' ? ['Severe pulmonary edema', 'Cardiomegaly'] : 
                             patient.riskLevel === 'High' ? ['Mild cardiomegaly noted'] : [],
              confidence: 0.85,
              riskScore: patient.riskLevel === 'Critical' ? 0.85 : patient.riskLevel === 'High' ? 0.65 : 0.45,
              recommendations: [
                'Follow-up chest X-ray in 2-4 weeks',
                'Consider echocardiogram if symptoms persist',
                'Monitor for signs of respiratory distress'
              ]
            },
            labAnalysis: {
              abnormalValues: patient.riskLevel === 'Critical' ? [
                { parameter: 'Lactate', value: '4.2 mmol/L', normalRange: '0.5-2.2 mmol/L', severity: 'severe' },
                { parameter: 'Creatinine', value: '2.8 mg/dL', normalRange: '0.6-1.2 mg/dL', severity: 'severe' }
              ] : patient.riskLevel === 'High' ? [
                { parameter: 'Glucose', value: '185 mg/dL', normalRange: '70-100 mg/dL', severity: 'moderate' },
                { parameter: 'Creatinine', value: '1.8 mg/dL', normalRange: '0.6-1.2 mg/dL', severity: 'moderate' }
              ] : [
                { parameter: 'Glucose', value: '110 mg/dL', normalRange: '70-100 mg/dL', severity: 'mild' }
              ],
              criticalFlags: patient.riskLevel === 'Critical' ? ['Severe metabolic acidosis', 'Acute kidney injury'] : [],
              summary: patient.riskLevel === 'Critical' ? 
                'Multiple critical abnormalities detected. Severe metabolic derangement requiring immediate intervention.' :
                patient.riskLevel === 'High' ? 
                'Moderate abnormalities detected. Elevated glucose and creatinine levels suggest diabetes with kidney involvement.' :
                'Mild glucose elevation noted. Monitor for diabetes development.'
            },
            clinicalAnalysis: {
              keyFindings: patient.symptoms,
              symptoms: patient.symptoms,
              possibleDiagnoses: [
                {
                  diagnosis: patient.diagnosis,
                  confidence: patient.riskLevel === 'Critical' ? 0.92 : patient.riskLevel === 'High' ? 0.75 : 0.65,
                  reasoning: `Clinical presentation and diagnostic findings consistent with ${patient.diagnosis.toLowerCase()}`
                }
              ],
              riskFactors: patient.riskLevel === 'Critical' ? 
                ['Sepsis', 'Multi-organ failure', 'Advanced age'] :
                patient.riskLevel === 'High' ? 
                ['Hypertension', 'Age > 50 years', 'Cardiovascular disease'] :
                ['Age', 'Lifestyle factors']
            },
            overallAssessment: {
              riskLevel: patient.riskLevel.toLowerCase(),
              confidence: patient.riskLevel === 'Critical' ? 0.95 : patient.riskLevel === 'High' ? 0.82 : 0.70,
              urgency: patient.riskLevel === 'Critical' ? 'immediate' : patient.riskLevel === 'High' ? 'urgent' : 'routine',
              recommendations: patient.riskLevel === 'Critical' ? [
                'Immediate ICU admission',
                'Aggressive fluid resuscitation',
                'Broad-spectrum antibiotics',
                'Continuous monitoring'
              ] : patient.riskLevel === 'High' ? [
                'Outpatient cardiology referral within 1 week',
                'Optimize blood pressure management',
                'Continue current medications as prescribed',
                'Lifestyle modifications counseling'
              ] : [
                'Routine follow-up in 2-4 weeks',
                'Continue current treatment plan',
                'Monitor symptoms'
              ],
              followUpRequired: true,
              explanation: `Based on the multimodal analysis, the patient shows ${patient.diagnosis.toLowerCase()}. ${
                patient.riskLevel === 'Critical' ? 
                'This is a life-threatening condition requiring immediate intensive care.' :
                patient.riskLevel === 'High' ? 
                'The combination of symptoms and findings suggests the need for prompt medical evaluation.' :
                'The condition appears stable with routine monitoring recommended.'
              }`
            }
          },
          aiAgent: {
            taskPlanner: {
              tasks: [
                'Review patient history and current presentation',
                'Analyze multimodal data inputs',
                'Generate risk stratification',
                'Provide evidence-based recommendations'
              ],
              priority: patient.riskLevel === 'Critical' ? 'immediate' : patient.riskLevel === 'High' ? 'urgent' : 'routine',
              estimatedTime: 240
            },
            recommendationAgent: {
              primaryRecommendations: patient.riskLevel === 'Critical' ? [
                'Immediate ICU admission',
                'Aggressive supportive care',
                'Continuous monitoring'
              ] : patient.riskLevel === 'High' ? [
                'Outpatient specialist referral within 1 week',
                'Optimize current management',
                'Close monitoring'
              ] : [
                'Routine follow-up',
                'Continue current treatment',
                'Lifestyle modifications'
              ],
              alternativeOptions: [
                'Consider alternative diagnostic workup if initial approach inconclusive',
                'Telemedicine follow-up option available for stable patients'
              ],
              contraindications: [
                'Monitor for drug interactions',
                'Consider comorbidities in treatment planning'
              ]
            },
            explanationAgent: {
              reasoning: 'The AI analysis integrates imaging findings, laboratory results, and clinical presentation to provide a comprehensive assessment.',
              evidenceBased: [
                'Recommendations based on current clinical guidelines',
                'Risk stratification follows established protocols',
                'Multimodal analysis improves diagnostic accuracy'
              ],
              limitations: [
                'AI analysis should supplement, not replace, clinical judgment',
                'Some findings may require additional clinical correlation'
              ]
            }
          },
          createdAt: new Date().toISOString(),
          completedAt: new Date().toISOString(),
          processingTime: 3500
        }
      }
      setAnalysis(mockAnalysis)
    }

    fetchAnalysis()
  }, [id])

  const getRiskBadgeClass = (risk) => {
    switch (risk) {
      case 'low':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'high':
        return 'bg-orange-100 text-orange-800'
      case 'critical':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'mild':
        return 'text-yellow-600'
      case 'moderate':
        return 'text-orange-600'
      case 'severe':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const exportReport = () => {
    try {
      // Validate that we have analysis data to export
      if (!analysis) {
        toast.error('No analysis data available to export');
        return;
      }

      // Generate report using the actual analysis data from the page
      const reportData = generateReportData(analysis);
      
      // Create and download the report
      downloadReport(reportData, analysis?.patientId?.patientId || analysis?.analysisId || 'analysis');
      
      toast.success('Analysis report exported successfully!');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export analysis report. Please try again.');
    }
  };

  const generateReportData = (analysisData) => {
    // Use the actual analysis data from the current page
    const patient = analysisData?.patientId || {};
    const results = analysisData?.results || {};
    const aiAgent = analysisData?.aiAgent || {};
    
    const reportDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Calculate patient age if date of birth is available
    const patientAge = patient.dateOfBirth ? calculateAge(patient.dateOfBirth) : null;

    return {
      header: {
        title: 'VitalsVantage AI Analysis Report',
        patientName: `${patient.firstName || 'Unknown'} ${patient.lastName || 'Patient'}`,
        patientId: patient.patientId || analysisData?.analysisId || 'N/A',
        analysisId: analysisData?.analysisId || 'N/A',
        reportDate,
        analysisDate: analysisData?.completedAt ? new Date(analysisData.completedAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }) : analysisData?.createdAt ? new Date(analysisData.createdAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }) : 'N/A'
      },
      patientInfo: {
        name: `${patient.firstName || 'Unknown'} ${patient.lastName || 'Patient'}`,
        patientId: patient.patientId || 'N/A',
        dateOfBirth: patient.dateOfBirth ? new Date(patient.dateOfBirth).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }) : 'N/A',
        gender: patient.gender ? patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1) : 'N/A',
        age: patientAge ? `${patientAge} years` : 'N/A',
        uploadedBy: patient.uploadedBy ? `${patient.uploadedBy.firstName || ''} ${patient.uploadedBy.lastName || ''}`.trim() : 'N/A'
      },
      overallAssessment: {
        riskLevel: results.overallAssessment?.riskLevel || 'unknown',
        confidence: results.overallAssessment?.confidence ? Math.round(results.overallAssessment.confidence * 100) : 0,
        urgency: results.overallAssessment?.urgency || 'routine',
        explanation: results.overallAssessment?.explanation || 'No explanation available for this analysis.',
        recommendations: results.overallAssessment?.recommendations || [],
        followUpRequired: results.overallAssessment?.followUpRequired || false
      },
      imageAnalysis: results.imageAnalysis ? {
        findings: results.imageAnalysis.findings || [],
        abnormalities: results.imageAnalysis.abnormalities || [],
        confidence: results.imageAnalysis.confidence ? Math.round(results.imageAnalysis.confidence * 100) : 0,
        recommendations: results.imageAnalysis.recommendations || [],
        riskScore: results.imageAnalysis.riskScore || 0
      } : null,
      labAnalysis: results.labAnalysis ? {
        abnormalValues: results.labAnalysis.abnormalValues || [],
        criticalFlags: results.labAnalysis.criticalFlags || [],
        summary: results.labAnalysis.summary || 'No lab analysis summary available.'
      } : null,
      clinicalAnalysis: results.clinicalAnalysis ? {
        keyFindings: results.clinicalAnalysis.keyFindings || [],
        symptoms: results.clinicalAnalysis.symptoms || [],
        riskFactors: results.clinicalAnalysis.riskFactors || [],
        possibleDiagnoses: results.clinicalAnalysis.possibleDiagnoses || []
      } : null,
      aiRecommendations: {
        primary: results.overallAssessment?.recommendations || [],
        alternative: aiAgent.recommendationAgent?.alternativeOptions || [],
        contraindications: aiAgent.recommendationAgent?.contraindications || [],
        taskPlanner: aiAgent.taskPlanner ? {
          tasks: aiAgent.taskPlanner.tasks || [],
          priority: aiAgent.taskPlanner.priority || 'routine',
          estimatedTime: aiAgent.taskPlanner.estimatedTime || 'N/A'
        } : null,
        explanationAgent: aiAgent.explanationAgent ? {
          reasoning: aiAgent.explanationAgent.reasoning || 'No reasoning provided',
          evidenceBased: aiAgent.explanationAgent.evidenceBased || [],
          limitations: aiAgent.explanationAgent.limitations || []
        } : null
      },
      processingInfo: {
        processingTime: analysisData?.processingTime ? `${analysisData.processingTime}ms` : 'N/A',
        analysisVersion: '2.1.0',
        confidence: results.overallAssessment?.confidence ? Math.round(results.overallAssessment.confidence * 100) : 0,
        status: analysisData?.status || 'completed',
        createdAt: analysisData?.createdAt ? new Date(analysisData.createdAt).toISOString() : new Date().toISOString(),
        completedAt: analysisData?.completedAt ? new Date(analysisData.completedAt).toISOString() : null
      }
    };
  };

  const calculateAge = (dateOfBirth) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  const downloadReport = (reportData, filename) => {
    // Generate HTML report
    const htmlContent = generateHTMLReport(reportData);
    
    // Create blob and download
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `VitalsVantage_Report_${filename}_${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const generateHTMLReport = (data) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.header.title}</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8fafc;
        }
        .header {
            background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
            color: white;
            padding: 30px;
            border-radius: 10px;
            margin-bottom: 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0 0 10px 0;
            font-size: 28px;
            font-weight: 700;
        }
        .header p {
            margin: 5px 0;
            opacity: 0.9;
        }
        .section {
            background: white;
            padding: 25px;
            margin-bottom: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .section h2 {
            color: #0284c7;
            border-bottom: 2px solid #e5e7eb;
            padding-bottom: 10px;
            margin-bottom: 20px;
            font-size: 20px;
        }
        .section h3 {
            color: #374151;
            margin-top: 20px;
            margin-bottom: 10px;
            font-size: 16px;
        }
        .risk-badge {
            display: inline-block;
            padding: 8px 16px;
            border-radius: 20px;
            font-weight: bold;
            text-transform: uppercase;
            font-size: 14px;
        }
        .risk-low { background-color: #dcfce7; color: #166534; }
        .risk-medium { background-color: #fef3c7; color: #92400e; }
        .risk-high { background-color: #fed7aa; color: #c2410c; }
        .risk-critical { background-color: #fecaca; color: #dc2626; }
        .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-bottom: 20px;
        }
        .info-item {
            background: #f8fafc;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #0284c7;
        }
        .info-label {
            font-weight: 600;
            color: #6b7280;
            font-size: 12px;
            text-transform: uppercase;
            margin-bottom: 5px;
        }
        .info-value {
            font-size: 16px;
            color: #111827;
            font-weight: 500;
        }
        .findings-list {
            list-style: none;
            padding: 0;
        }
        .findings-list li {
            background: #f0f9ff;
            margin: 8px 0;
            padding: 12px;
            border-radius: 6px;
            border-left: 4px solid #0284c7;
        }
        .abnormal-value {
            background: #fef3c7;
            padding: 15px;
            border-radius: 8px;
            margin: 10px 0;
            border-left: 4px solid #f59e0b;
        }
        .recommendation {
            background: #ecfdf5;
            padding: 12px;
            margin: 8px 0;
            border-radius: 6px;
            border-left: 4px solid #10b981;
        }
        .contraindication {
            background: #fef2f2;
            padding: 12px;
            margin: 8px 0;
            border-radius: 6px;
            border-left: 4px solid #ef4444;
        }
        .footer {
            text-align: center;
            padding: 20px;
            color: #6b7280;
            font-size: 12px;
            border-top: 1px solid #e5e7eb;
            margin-top: 30px;
        }
        .confidence-bar {
            background: #e5e7eb;
            height: 8px;
            border-radius: 4px;
            overflow: hidden;
            margin-top: 5px;
        }
        .confidence-fill {
            background: #0284c7;
            height: 100%;
            transition: width 0.3s ease;
        }
        @media print {
            body { background-color: white; }
            .section { box-shadow: none; border: 1px solid #e5e7eb; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>${data.header.title}</h1>
        <p><strong>Patient:</strong> ${data.header.patientName}</p>
        <p><strong>Patient ID:</strong> ${data.header.patientId} | <strong>Analysis ID:</strong> ${data.header.analysisId}</p>
        <p><strong>Report Generated:</strong> ${data.header.reportDate}</p>
    </div>

    <div class="section">
        <h2>Patient Information</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">Full Name</div>
                <div class="info-value">${data.patientInfo.name}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Patient ID</div>
                <div class="info-value">${data.patientInfo.patientId}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Date of Birth</div>
                <div class="info-value">${data.patientInfo.dateOfBirth}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Age</div>
                <div class="info-value">${data.patientInfo.age} years</div>
            </div>
            <div class="info-item">
                <div class="info-label">Gender</div>
                <div class="info-value">${data.patientInfo.gender}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Analysis Date</div>
                <div class="info-value">${data.header.analysisDate}</div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>Overall Assessment</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">Risk Level</div>
                <div class="info-value">
                    <span class="risk-badge risk-${data.overallAssessment.riskLevel}">${data.overallAssessment.riskLevel}</span>
                </div>
            </div>
            <div class="info-item">
                <div class="info-label">Confidence</div>
                <div class="info-value">
                    ${data.overallAssessment.confidence}%
                    <div class="confidence-bar">
                        <div class="confidence-fill" style="width: ${data.overallAssessment.confidence}%"></div>
                    </div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-label">Urgency</div>
                <div class="info-value">${data.overallAssessment.urgency}</div>
            </div>
        </div>
        
        <h3>AI Explanation</h3>
        <p style="background: #f0f9ff; padding: 15px; border-radius: 8px; border-left: 4px solid #0284c7;">
            ${data.overallAssessment.explanation}
        </p>
    </div>

    ${data.imageAnalysis ? `
    <div class="section">
        <h2>Image Analysis</h2>
        <div class="info-item">
            <div class="info-label">Confidence Level</div>
            <div class="info-value">${data.imageAnalysis.confidence}%</div>
        </div>
        
        <h3>Key Findings</h3>
        <ul class="findings-list">
            ${data.imageAnalysis.findings.map(finding => `<li>✓ ${finding}</li>`).join('')}
        </ul>
        
        ${data.imageAnalysis.abnormalities.length > 0 ? `
        <h3>Abnormalities</h3>
        <ul class="findings-list">
            ${data.imageAnalysis.abnormalities.map(abnormality => `<li style="background: #fef3c7; border-left-color: #f59e0b;">⚠ ${abnormality}</li>`).join('')}
        </ul>
        ` : ''}
    </div>
    ` : ''}

    ${data.labAnalysis ? `
    <div class="section">
        <h2>Laboratory Analysis</h2>
        
        ${data.labAnalysis.abnormalValues.length > 0 ? `
        <h3>Abnormal Values</h3>
        ${data.labAnalysis.abnormalValues.map(lab => `
        <div class="abnormal-value">
            <strong>${lab.parameter || 'Unknown Parameter'}</strong><br>
            <strong>Value:</strong> ${lab.value || 'N/A'} | <strong>Normal Range:</strong> ${lab.normalRange || 'N/A'}<br>
            <strong>Severity:</strong> <span style="text-transform: capitalize; color: ${lab.severity === 'severe' ? '#dc2626' : lab.severity === 'moderate' ? '#f59e0b' : '#10b981'};">${lab.severity || 'unknown'}</span>
        </div>
        `).join('')}
        ` : ''}
        
        <h3>Summary</h3>
        <p style="background: #f0f9ff; padding: 15px; border-radius: 8px; border-left: 4px solid #0284c7;">
            ${data.labAnalysis.summary}
        </p>
    </div>
    ` : ''}

    ${data.clinicalAnalysis ? `
    <div class="section">
        <h2>Clinical Analysis</h2>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;">
            <div>
                <h3>Key Findings</h3>
                <ul class="findings-list">
                    ${data.clinicalAnalysis.keyFindings.map(finding => `<li>${finding}</li>`).join('')}
                </ul>
            </div>
            
            <div>
                <h3>Symptoms</h3>
                <ul class="findings-list">
                    ${data.clinicalAnalysis.symptoms.map(symptom => `<li>${symptom}</li>`).join('')}
                </ul>
            </div>
            
            <div>
                <h3>Risk Factors</h3>
                <ul class="findings-list">
                    ${data.clinicalAnalysis.riskFactors.map(factor => `<li>${factor}</li>`).join('')}
                </ul>
            </div>
        </div>
        
        ${data.clinicalAnalysis.possibleDiagnoses.length > 0 ? `
        <h3>Possible Diagnoses</h3>
        ${data.clinicalAnalysis.possibleDiagnoses.map(diagnosis => `
        <div style="background: white; border: 1px solid #e5e7eb; padding: 15px; margin: 10px 0; border-radius: 8px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <strong>${diagnosis.diagnosis || 'Unknown Diagnosis'}</strong>
                <span style="background: #0284c7; color: white; padding: 4px 8px; border-radius: 12px; font-size: 12px;">
                    ${Math.round((diagnosis.confidence || 0) * 100)}% confidence
                </span>
            </div>
            <p style="margin: 0; color: #6b7280;">${diagnosis.reasoning || 'No reasoning provided'}</p>
        </div>
        `).join('')}
        ` : ''}
    </div>
    ` : ''}

    <div class="section">
        <h2>Recommendations</h2>
        
        <h3>Primary Recommendations</h3>
        ${data.aiRecommendations.primary.map(rec => `<div class="recommendation">✓ ${rec}</div>`).join('')}
        
        ${data.aiRecommendations.alternative.length > 0 ? `
        <h3>Alternative Options</h3>
        ${data.aiRecommendations.alternative.map(alt => `<div class="recommendation">• ${alt}</div>`).join('')}
        ` : ''}
        
        ${data.aiRecommendations.contraindications.length > 0 ? `
        <h3>Contraindications & Cautions</h3>
        ${data.aiRecommendations.contraindications.map(contra => `<div class="contraindication">⚠ ${contra}</div>`).join('')}
        ` : ''}
    </div>

    <div class="section">
        <h2>Analysis Information</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">Processing Time</div>
                <div class="info-value">${data.processingInfo.processingTime}ms</div>
            </div>
            <div class="info-item">
                <div class="info-label">Analysis Version</div>
                <div class="info-value">${data.processingInfo.analysisVersion}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Overall Confidence</div>
                <div class="info-value">${data.processingInfo.confidence}%</div>
            </div>
        </div>
    </div>

    <div class="footer">
        <p><strong>VitalsVantage - Agentic Multimodal Clinical Co-Pilot</strong></p>
        <p>This report was generated by AI analysis and should be reviewed by qualified medical professionals.</p>
        <p>Report generated on ${data.header.reportDate}</p>
    </div>
</body>
</html>
    `.trim();
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <Clock className="h-12 w-12 text-medical-600 animate-pulse mx-auto mb-4" />
            <p className="text-gray-600">Loading analysis results...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="p-6">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Analysis Not Found</h2>
          <p className="text-gray-600 mb-4">The requested analysis could not be found or is still processing.</p>
          <div className="space-x-4">
            <Link to="/dashboard" className="btn-primary">
              Return to Dashboard
            </Link>
            <button 
              onClick={() => window.location.reload()} 
              className="btn-secondary"
            >
              Refresh Page
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Check if analysis has minimal required data
  const hasValidData = analysis && (
    analysis.results?.overallAssessment || 
    analysis.results?.imageAnalysis || 
    analysis.results?.labAnalysis || 
    analysis.results?.clinicalAnalysis
  );

  if (!hasValidData) {
    return (
      <div className="p-6">
        <div className="text-center">
          <Clock className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Analysis In Progress</h2>
          <p className="text-gray-600 mb-4">
            The analysis is still being processed. Please wait a moment and refresh the page.
          </p>
          <div className="space-x-4">
            <button 
              onClick={() => window.location.reload()} 
              className="btn-primary"
            >
              Refresh Analysis
            </button>
            <Link to="/dashboard" className="btn-secondary">
              Return to Dashboard
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <Link
          to="/dashboard"
          className="inline-flex items-center text-medical-600 hover:text-medical-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Link>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">AI Analysis Results</h1>
            <p className="text-gray-600 mt-2">Analysis ID: {analysis.analysisId}</p>
          </div>
          <div className="flex items-center space-x-4">
            <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getRiskBadgeClass(analysis?.results?.overallAssessment?.riskLevel || 'low')}`}>
              {(analysis?.results?.overallAssessment?.riskLevel || 'unknown').toUpperCase()} RISK
            </span>
            <button 
              onClick={exportReport}
              className="btn-secondary flex items-center"
            >
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </button>
          </div>
        </div>
      </div>

      {/* Patient Info */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center mb-4">
          <User className="h-5 w-5 text-medical-600 mr-2" />
          <h2 className="text-lg font-semibold text-gray-900">Patient Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-600">Patient Name</p>
            <p className="font-medium text-gray-900">
              {analysis?.patientId?.firstName || 'Unknown'} {analysis?.patientId?.lastName || 'Patient'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Patient ID</p>
            <p className="font-medium text-gray-900">{analysis?.patientId?.patientId || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Date of Birth</p>
            <p className="font-medium text-gray-900">
              {analysis?.patientId?.dateOfBirth ? new Date(analysis.patientId.dateOfBirth).toLocaleDateString() : 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Analysis Date</p>
            <p className="font-medium text-gray-900">
              {analysis?.completedAt ? new Date(analysis.completedAt).toLocaleDateString() : 'N/A'}
            </p>
          </div>
        </div>
      </div>

      {/* Overall Assessment */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center mb-4">
          <Brain className="h-5 w-5 text-medical-600 mr-2" />
          <h2 className="text-lg font-semibold text-gray-900">Overall Assessment</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Risk Level</p>
            <span className={`inline-flex px-3 py-1 text-lg font-bold rounded-full ${getRiskBadgeClass(analysis?.results?.overallAssessment?.riskLevel || 'low')}`}>
              {(analysis?.results?.overallAssessment?.riskLevel || 'unknown').toUpperCase()}
            </span>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Confidence</p>
            <p className="text-2xl font-bold text-gray-900">
              {Math.round((analysis?.results?.overallAssessment?.confidence || 0) * 100)}%
            </p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Urgency</p>
            <p className="text-lg font-semibold text-gray-900 capitalize">
              {analysis?.results?.overallAssessment?.urgency || 'routine'}
            </p>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">AI Explanation</h3>
          <p className="text-blue-800">{analysis?.results?.overallAssessment?.explanation || 'Analysis explanation not available.'}</p>
        </div>
      </div>

      {/* Analysis Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Image Analysis */}
        {analysis?.results?.imageAnalysis && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <Eye className="h-5 w-5 text-medical-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Image Analysis</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Key Findings</h3>
                <ul className="space-y-1">
                  {(analysis.results.imageAnalysis.findings || []).map((finding, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{finding}</span>
                    </li>
                  ))}
                  {(!analysis.results.imageAnalysis.findings || analysis.results.imageAnalysis.findings.length === 0) && (
                    <li className="text-sm text-gray-500 italic">No findings available</li>
                  )}
                </ul>
              </div>

              {(analysis.results.imageAnalysis.abnormalities?.length > 0) && (
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Abnormalities</h3>
                  <ul className="space-y-1">
                    {analysis.results.imageAnalysis.abnormalities.map((abnormality, index) => (
                      <li key={index} className="flex items-start">
                        <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{abnormality}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Confidence:</span>
                <span className="font-medium">{Math.round((analysis.results.imageAnalysis.confidence || 0) * 100)}%</span>
              </div>
            </div>
          </div>
        )}

        {/* Lab Analysis */}
        {analysis?.results?.labAnalysis && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <FileText className="h-5 w-5 text-medical-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Lab Analysis</h2>
            </div>
            
            <div className="space-y-4">
              {(analysis.results.labAnalysis.abnormalValues?.length > 0) && (
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Abnormal Values</h3>
                  <div className="space-y-2">
                    {analysis.results.labAnalysis.abnormalValues.map((lab, index) => (
                      <div key={index} className="p-3 bg-yellow-50 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-gray-900">{lab.parameter || 'Unknown Parameter'}</p>
                            <p className="text-sm text-gray-600">Normal: {lab.normalRange || 'N/A'}</p>
                          </div>
                          <div className="text-right">
                            <p className={`font-medium ${getSeverityColor(lab.severity)}`}>
                              {lab.value || 'N/A'}
                            </p>
                            <p className="text-xs text-gray-500 capitalize">{lab.severity || 'unknown'}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-blue-50 rounded-lg p-3">
                <h3 className="font-medium text-blue-900 mb-1">Summary</h3>
                <p className="text-sm text-blue-800">{analysis.results.labAnalysis.summary || 'No lab analysis summary available.'}</p>
              </div>
            </div>
          </div>
        )}

        {/* Fallback when no analysis sections are available */}
        {!analysis?.results?.imageAnalysis && !analysis?.results?.labAnalysis && (
          <div className="col-span-full">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Detailed Analysis Available</h3>
              <p className="text-gray-600">
                Detailed image and lab analysis results are not available for this patient.
                Only overall assessment data is shown.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Clinical Analysis */}
      {analysis?.results?.clinicalAnalysis && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center mb-4">
            <Stethoscope className="h-5 w-5 text-medical-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Clinical Analysis</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Key Findings</h3>
              <ul className="space-y-1">
                {(analysis.results.clinicalAnalysis.keyFindings || []).map((finding, index) => (
                  <li key={index} className="text-sm text-gray-700">• {finding}</li>
                ))}
                {(!analysis.results.clinicalAnalysis.keyFindings || analysis.results.clinicalAnalysis.keyFindings.length === 0) && (
                  <li className="text-sm text-gray-500 italic">No key findings available</li>
                )}
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-2">Symptoms</h3>
              <ul className="space-y-1">
                {(analysis.results.clinicalAnalysis.symptoms || []).map((symptom, index) => (
                  <li key={index} className="text-sm text-gray-700">• {symptom}</li>
                ))}
                {(!analysis.results.clinicalAnalysis.symptoms || analysis.results.clinicalAnalysis.symptoms.length === 0) && (
                  <li className="text-sm text-gray-500 italic">No symptoms documented</li>
                )}
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-2">Risk Factors</h3>
              <ul className="space-y-1">
                {(analysis.results.clinicalAnalysis.riskFactors || []).map((factor, index) => (
                  <li key={index} className="text-sm text-gray-700">• {factor}</li>
                ))}
                {(!analysis.results.clinicalAnalysis.riskFactors || analysis.results.clinicalAnalysis.riskFactors.length === 0) && (
                  <li className="text-sm text-gray-500 italic">No risk factors identified</li>
                )}
              </ul>
            </div>
          </div>

          {(analysis.results.clinicalAnalysis.possibleDiagnoses?.length > 0) && (
            <div className="mt-6">
              <h3 className="font-medium text-gray-900 mb-3">Possible Diagnoses</h3>
              <div className="space-y-3">
                {analysis.results.clinicalAnalysis.possibleDiagnoses.map((diagnosis, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-gray-900">{diagnosis.diagnosis || 'Unknown Diagnosis'}</h4>
                      <span className="text-sm font-medium text-medical-600">
                        {Math.round((diagnosis.confidence || 0) * 100)}% confidence
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{diagnosis.reasoning || 'No reasoning provided'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Recommendations */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center mb-4">
          <TrendingUp className="h-5 w-5 text-medical-600 mr-2" />
          <h2 className="text-lg font-semibold text-gray-900">Recommendations</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Primary Recommendations</h3>
            <ul className="space-y-2">
              {(analysis?.results?.overallAssessment?.recommendations || []).map((rec, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{rec}</span>
                </li>
              ))}
              {(!analysis?.results?.overallAssessment?.recommendations || analysis.results.overallAssessment.recommendations.length === 0) && (
                <li className="text-sm text-gray-500 italic">No primary recommendations available</li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-gray-900 mb-3">Alternative Options</h3>
            <ul className="space-y-2">
              {(analysis?.aiAgent?.recommendationAgent?.alternativeOptions || []).map((option, index) => (
                <li key={index} className="flex items-start">
                  <Activity className="h-4 w-4 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{option}</span>
                </li>
              ))}
              {(!analysis?.aiAgent?.recommendationAgent?.alternativeOptions || analysis.aiAgent.recommendationAgent.alternativeOptions.length === 0) && (
                <li className="text-sm text-gray-500 italic">No alternative options available</li>
              )}
            </ul>
          </div>
        </div>

        {(analysis?.aiAgent?.recommendationAgent?.contraindications?.length > 0) && (
          <div className="mt-6 p-4 bg-red-50 rounded-lg">
            <h3 className="font-medium text-red-900 mb-2">Contraindications & Cautions</h3>
            <ul className="space-y-1">
              {analysis.aiAgent.recommendationAgent.contraindications.map((contra, index) => (
                <li key={index} className="flex items-start">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-sm text-red-800">{contra}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default AnalysisPage