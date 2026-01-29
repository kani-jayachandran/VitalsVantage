import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { 
  RefreshCw, 
  Search, 
  Filter, 
  Download,
  Users,
  AlertTriangle,
  Activity,
  TrendingUp,
  Calendar,
  MapPin,
  Heart,
  Thermometer,
  Eye,
  FileText
} from 'lucide-react'
import { Line, Bar, Doughnut, Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import { getDataset, generateAndSaveDataset } from '../services/datasetGenerator'
import { analyzeDatasetTrends, classifyRisk, generateMedicalSummary } from '../services/analysisEngine'
import toast from 'react-hot-toast'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

const SyntheticDataDashboard = () => {
  const [dataset, setDataset] = useState([])
  const [trends, setTrends] = useState(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [riskFilter, setRiskFilter] = useState('all')
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [showAnalysis, setShowAnalysis] = useState(false)

  // Load dataset on component mount
  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const data = getDataset()
      setDataset(data)
      
      // Analyze trends
      const trendAnalysis = analyzeDatasetTrends(data)
      setTrends(trendAnalysis)
      
      toast.success(`Loaded ${data.length} synthetic patients`)
    } catch (error) {
      console.error('Error loading dataset:', error)
      toast.error('Failed to load dataset')
    } finally {
      setLoading(false)
    }
  }

  const regenerateDataset = async () => {
    setLoading(true)
    try {
      const newData = generateAndSaveDataset(200)
      setDataset(newData)
      
      const trendAnalysis = analyzeDatasetTrends(newData)
      setTrends(trendAnalysis)
      
      toast.success('Generated new synthetic dataset!')
    } catch (error) {
      console.error('Error generating dataset:', error)
      toast.error('Failed to generate dataset')
    } finally {
      setLoading(false)
    }
  }

  // Filter and search patients
  const filteredPatients = useMemo(() => {
    let filtered = dataset

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(patient => 
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.location.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Risk filter
    if (riskFilter !== 'all') {
      filtered = filtered.filter(patient => {
        const analysis = classifyRisk(patient)
        return analysis.riskLevel === riskFilter
      })
    }

    return filtered
  }, [dataset, searchTerm, riskFilter])

  const getRiskBadgeClass = (riskLevel) => {
    switch (riskLevel) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient)
    setShowAnalysis(true)
  }

  const exportData = () => {
    const dataStr = JSON.stringify(dataset, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `vitalsvantage-synthetic-data-${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
    toast.success('Dataset exported successfully!')
  }

  // Chart configurations
  const riskDistributionData = trends ? {
    labels: ['Low Risk', 'Medium Risk', 'High Risk', 'Critical Risk'],
    datasets: [{
      data: [
        trends.riskDistribution.low,
        trends.riskDistribution.medium,
        trends.riskDistribution.high,
        trends.riskDistribution.critical
      ],
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',
        'rgba(251, 191, 36, 0.8)',
        'rgba(249, 115, 22, 0.8)',
        'rgba(239, 68, 68, 0.8)'
      ],
      borderColor: [
        'rgb(34, 197, 94)',
        'rgb(251, 191, 36)',
        'rgb(249, 115, 22)',
        'rgb(239, 68, 68)'
      ],
      borderWidth: 2
    }]
  } : null

  const dailyTrendsData = trends ? {
    labels: trends.dailyTrends.slice(-14).map(d => new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
    datasets: [{
      label: 'Daily Visits',
      data: trends.dailyTrends.slice(-14).map(d => d.count),
      borderColor: 'rgb(14, 165, 233)',
      backgroundColor: 'rgba(14, 165, 233, 0.1)',
      tension: 0.4,
      fill: true
    }]
  } : null

  const symptomData = trends ? {
    labels: trends.topSymptoms.map(s => s.symptom),
    datasets: [{
      label: 'Symptom Frequency',
      data: trends.topSymptoms.map(s => s.count),
      backgroundColor: 'rgba(14, 165, 233, 0.8)',
      borderColor: 'rgb(14, 165, 233)',
      borderWidth: 1
    }]
  } : null

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  }

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <RefreshCw className="h-12 w-12 text-medical-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Loading synthetic healthcare data...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Synthetic Data Dashboard</h1>
            <p className="text-gray-600 mt-2">AI-Generated Healthcare Analytics</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={exportData}
              className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </button>
            <button
              onClick={regenerateDataset}
              disabled={loading}
              className="flex items-center px-4 py-2 bg-medical-600 text-white rounded-lg hover:bg-medical-700 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Regenerate Dataset
            </button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      {trends && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Patients</p>
                <p className="text-2xl font-bold text-gray-900">{trends.totalPatients}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">High Risk Patients</p>
                <p className="text-2xl font-bold text-gray-900">
                  {trends.riskDistribution.high + trends.riskDistribution.critical}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Heart className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Heart Rate</p>
                <p className="text-2xl font-bold text-gray-900">{trends.avgVitals.heartRate} bpm</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Thermometer className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Temperature</p>
                <p className="text-2xl font-bold text-gray-900">{trends.avgVitals.temperature}°F</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      {trends && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Risk Distribution */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Risk Distribution</h2>
            <div className="h-64">
              <Doughnut data={riskDistributionData} options={doughnutOptions} />
            </div>
          </div>

          {/* Daily Trends */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Daily Visit Trends</h2>
            <div className="h-64">
              <Line data={dailyTrendsData} options={chartOptions} />
            </div>
          </div>

          {/* Top Symptoms */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Most Common Symptoms</h2>
            <div className="h-64">
              <Bar data={symptomData} options={chartOptions} />
            </div>
          </div>

          {/* Age Distribution */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Age Groups</h2>
            <div className="space-y-3">
              {Object.entries(trends.ageGroups).map(([group, count]) => (
                <div key={group} className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{group} years</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                      <div 
                        className="bg-medical-600 h-2 rounded-full" 
                        style={{ width: `${(count / trends.totalPatients) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Patient Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Patient Records</h2>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patients..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-500"
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value)}
              >
                <option value="all">All Risk Levels</option>
                <option value="low">Low Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="high">High Risk</option>
                <option value="critical">Critical Risk</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Age/Gender
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vitals
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Visit Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPatients.slice(0, 50).map((patient) => {
                const analysis = classifyRisk(patient)
                return (
                  <tr key={patient.patientId} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{patient.name}</div>
                        <div className="text-sm text-gray-500">{patient.patientId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{patient.age} years</div>
                      <div className="text-sm text-gray-500 capitalize">{patient.gender}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                        <div>
                          <div className="text-sm text-gray-900">{patient.location}</div>
                          <div className="text-sm text-gray-500 capitalize">{patient.locationType}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getRiskBadgeClass(analysis.riskLevel)}`}>
                        {analysis.riskLevel.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div>BP: {patient.observations.bloodPressureSys}/{patient.observations.bloodPressureDia}</div>
                      <div>HR: {patient.observations.heartRate} bpm</div>
                      <div>O2: {patient.observations.oxygenSaturation}%</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(patient.visitDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handlePatientSelect(patient)}
                        className="text-medical-600 hover:text-medical-900 flex items-center"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Analyze
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filteredPatients.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No patients found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Patient Analysis Modal */}
      {showAnalysis && selectedPatient && (
        <PatientAnalysisModal 
          patient={selectedPatient}
          onClose={() => setShowAnalysis(false)}
        />
      )}
    </div>
  )
}

// Patient Analysis Modal Component
const PatientAnalysisModal = ({ patient, onClose }) => {
  const [analyzing, setAnalyzing] = useState(true)
  const [analysis, setAnalysis] = useState(null)
  const [summary, setSummary] = useState('')

  useEffect(() => {
    // Simulate AI processing
    setTimeout(() => {
      const patientAnalysis = classifyRisk(patient)
      const medicalSummary = generateMedicalSummary(patient)
      
      setAnalysis(patientAnalysis)
      setSummary(medicalSummary)
      setAnalyzing(false)
    }, 2000)
  }, [patient])

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'critical': return 'text-red-600'
      case 'high': return 'text-orange-600'
      case 'medium': return 'text-yellow-600'
      case 'low': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">AI Analysis Results</h2>
              <p className="text-gray-600">{patient.name} ({patient.patientId})</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6">
          {analyzing ? (
            <div className="text-center py-12">
              <Activity className="h-12 w-12 text-medical-600 animate-pulse mx-auto mb-4" />
              <p className="text-gray-600">Analyzing patient data...</p>
              <div className="mt-4 space-y-2">
                <div className="text-sm text-gray-500">Processing vital signs...</div>
                <div className="text-sm text-gray-500">Evaluating symptoms...</div>
                <div className="text-sm text-gray-500">Generating recommendations...</div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Risk Assessment */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Risk Assessment</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${getRiskColor(analysis.riskLevel)}`}>
                      {analysis.riskLevel.toUpperCase()}
                    </div>
                    <div className="text-sm text-gray-600">Risk Level</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-900">{analysis.confidence}%</div>
                    <div className="text-sm text-gray-600">Confidence</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-900">{analysis.alerts.length}</div>
                    <div className="text-sm text-gray-600">Active Alerts</div>
                  </div>
                </div>
              </div>

              {/* Alerts */}
              {analysis.alerts.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Active Alerts</h3>
                  <div className="space-y-2">
                    {analysis.alerts.map((alert, index) => (
                      <div key={index} className={`p-3 rounded-lg border ${
                        alert.type === 'critical' ? 'bg-red-50 border-red-200' :
                        alert.type === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                        'bg-blue-50 border-blue-200'
                      }`}>
                        <div className="flex items-start">
                          <AlertTriangle className={`h-5 w-5 mt-0.5 mr-2 ${
                            alert.type === 'critical' ? 'text-red-600' :
                            alert.type === 'warning' ? 'text-yellow-600' :
                            'text-blue-600'
                          }`} />
                          <div>
                            <div className="font-medium text-gray-900">{alert.message}</div>
                            <div className="text-sm text-gray-600">{alert.detail}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Medical Summary */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Medical Summary</h3>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-gray-800 leading-relaxed">{summary}</p>
                </div>
              </div>

              {/* Patient Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Vital Signs</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Temperature:</span>
                      <span className="font-medium">{patient.observations.temperature}°F</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Heart Rate:</span>
                      <span className="font-medium">{patient.observations.heartRate} bpm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Blood Pressure:</span>
                      <span className="font-medium">{patient.observations.bloodPressureSys}/{patient.observations.bloodPressureDia} mmHg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Oxygen Saturation:</span>
                      <span className="font-medium">{patient.observations.oxygenSaturation}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Respiratory Rate:</span>
                      <span className="font-medium">{patient.observations.respiratoryRate}/min</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Symptoms</h3>
                  <div className="space-y-2">
                    {Object.entries(patient.symptoms).map(([symptom, present]) => (
                      <div key={symptom} className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-2 ${present ? 'bg-red-500' : 'bg-gray-300'}`}></div>
                        <span className={`text-sm ${present ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                          {symptom.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default SyntheticDataDashboard