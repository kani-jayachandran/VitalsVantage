import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Upload, 
  FileText, 
  Image, 
  User, 
  Calendar,
  Activity,
  AlertCircle,
  CheckCircle,
  Loader
} from 'lucide-react'
import toast from 'react-hot-toast'
import FileUploadZone from '../components/FileUploadZone'
import VitalsInput from '../components/VitalsInput'

const UploadPage = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    medicalRecordNumber: '',
    clinicalNotes: ''
  })
  const [files, setFiles] = useState([])
  const [vitals, setVitals] = useState({
    bloodPressure: { systolic: '', diastolic: '' },
    heartRate: '',
    temperature: '',
    respiratoryRate: '',
    oxygenSaturation: '',
    weight: '',
    height: ''
  })
  const [uploading, setUploading] = useState(false)
  const [analysisId, setAnalysisId] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.firstName || !formData.lastName || !formData.dateOfBirth || !formData.gender) {
      toast.error('Please fill in all required fields')
      return
    }

    setUploading(true)

    try {
      // Prepare the data to send
      const uploadData = {
        ...formData,
        vitals: JSON.stringify(vitals),
        fileTypes: files.map(f => {
          // Determine file type based on mimetype or name
          if (f.type.startsWith('image/')) return 'xray';
          if (f.type === 'application/pdf') return 'lab_report';
          if (f.type.startsWith('text/')) return 'clinical_notes';
          return 'other';
        })
      };

      // Simulate API call
      const response = await fetch('/api/patient/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(uploadData)
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const result = await response.json();
      
      const mockAnalysisId = result.analysisId;
      setAnalysisId(mockAnalysisId)
      
      toast.success('Patient data uploaded successfully!')
      toast.success('AI analysis initiated...')
      
      // Show processing status
      setTimeout(() => {
        toast.success('Analysis completed!')
        navigate(`/analysis/${mockAnalysisId}`)
      }, 4000)
      
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Upload failed. Please try again.')
      setUploading(false)
    }
  }

  if (analysisId) {
    return (
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <div className="mb-6">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload Successful!</h2>
              <p className="text-gray-600">Patient data has been uploaded and AI analysis is in progress.</p>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-center mb-2">
                <Loader className="h-5 w-5 text-blue-600 animate-spin mr-2" />
                <span className="text-blue-800 font-medium">AI Analysis in Progress...</span>
              </div>
              <p className="text-blue-700 text-sm">Analysis ID: {analysisId}</p>
            </div>

            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center justify-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                <span>Patient data validated</span>
              </div>
              <div className="flex items-center justify-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                <span>Files processed</span>
              </div>
              <div className="flex items-center justify-center">
                <Loader className="h-4 w-4 text-blue-500 animate-spin mr-2" />
                <span>AI analysis running...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Upload Patient Data</h1>
        <p className="text-gray-600 mt-2">
          Upload patient information and medical files for AI-powered analysis
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Patient Information */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <User className="h-5 w-5 text-medical-600 mr-2" />
                <h2 className="text-lg font-semibold text-gray-900">Patient Information</h2>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    className="input-field"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Enter first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    className="input-field"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Enter last name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    required
                    className="input-field"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gender *
                  </label>
                  <select
                    name="gender"
                    required
                    className="input-field"
                    value={formData.gender}
                    onChange={handleInputChange}
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Medical Record Number
                </label>
                <input
                  type="text"
                  name="medicalRecordNumber"
                  className="input-field"
                  value={formData.medicalRecordNumber}
                  onChange={handleInputChange}
                  placeholder="Enter MRN (optional)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Clinical Notes
                </label>
                <textarea
                  name="clinicalNotes"
                  rows={4}
                  className="input-field"
                  value={formData.clinicalNotes}
                  onChange={handleInputChange}
                  placeholder="Enter clinical observations, symptoms, history..."
                />
              </div>
            </div>

            {/* Vital Signs */}
            <VitalsInput vitals={vitals} setVitals={setVitals} />
          </div>

          {/* File Upload */}
          <div className="space-y-6">
            <FileUploadZone files={files} setFiles={setFiles} />

            {/* Upload Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <Activity className="h-5 w-5 text-medical-600 mr-2" />
                <h2 className="text-lg font-semibold text-gray-900">Upload Summary</h2>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Patient Name:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formData.firstName && formData.lastName 
                      ? `${formData.firstName} ${formData.lastName}`
                      : 'Not specified'
                    }
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Files Uploaded:</span>
                  <span className="text-sm font-medium text-gray-900">{files.length}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Clinical Notes:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formData.clinicalNotes ? 'Provided' : 'None'}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-600">Vital Signs:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {Object.values(vitals).some(v => 
                      typeof v === 'string' ? v : Object.values(v).some(val => val)
                    ) ? 'Provided' : 'None'}
                  </span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium mb-1">AI Analysis Will Include:</p>
                    <ul className="list-disc list-inside space-y-1 text-blue-700">
                      <li>Medical image analysis (if uploaded)</li>
                      <li>Lab report processing</li>
                      <li>Clinical notes NLP analysis</li>
                      <li>Risk assessment and recommendations</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-8 flex justify-center">
          <button
            type="submit"
            disabled={uploading}
            className="bg-medical-600 hover:bg-medical-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-lg font-semibold flex items-center transition-colors"
          >
            {uploading ? (
              <>
                <Loader className="h-5 w-5 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Upload className="h-5 w-5 mr-2" />
                Upload & Analyze
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default UploadPage