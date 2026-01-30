import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { 
  Upload, 
  FileText, 
  Image, 
  X,
  File,
  AlertCircle
} from 'lucide-react'
import toast from 'react-hot-toast'

const FileUploadZone = ({ files, setFiles }) => {
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    // Handle rejected files
    if (rejectedFiles.length > 0) {
      rejectedFiles.forEach(({ file, errors }) => {
        errors.forEach(error => {
          if (error.code === 'file-too-large') {
            toast.error(`${file.name} is too large. Max size is 10MB.`)
          } else if (error.code === 'file-invalid-type') {
            toast.error(`${file.name} is not a supported file type.`)
          }
        })
      })
    }

    // Handle accepted files
    if (acceptedFiles.length > 0) {
      const newFiles = acceptedFiles.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null
      }))

      setFiles(prev => [...prev, ...newFiles])
      toast.success(`${acceptedFiles.length} file(s) uploaded successfully`)
    }
  }, [setFiles])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.bmp', '.tiff'],
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: true
  })

  const removeFile = (fileId) => {
    setFiles(prev => {
      const updatedFiles = prev.filter(f => f.id !== fileId)
      // Revoke object URL to prevent memory leaks
      const fileToRemove = prev.find(f => f.id === fileId)
      if (fileToRemove?.preview) {
        URL.revokeObjectURL(fileToRemove.preview)
      }
      return updatedFiles
    })
    toast.success('File removed')
  }

  const getFileIcon = (type) => {
    if (type.startsWith('image/')) {
      return <Image className="h-5 w-5 text-blue-500" />
    } else if (type === 'application/pdf') {
      return <FileText className="h-5 w-5 text-red-500" />
    } else {
      return <File className="h-5 w-5 text-gray-500" />
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFileTypeLabel = (type) => {
    if (type.startsWith('image/')) return 'Medical Image'
    if (type === 'application/pdf') return 'Lab Report'
    if (type.startsWith('text/')) return 'Clinical Notes'
    return 'Document'
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center mb-4">
        <Upload className="h-5 w-5 text-medical-600 mr-2" />
        <h2 className="text-lg font-semibold text-gray-900">Medical Files</h2>
      </div>

      {/* Upload Zone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive
            ? 'border-medical-400 bg-medical-50'
            : 'border-gray-300 hover:border-medical-400 hover:bg-gray-50'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        {isDragActive ? (
          <p className="text-medical-600 font-medium">Drop files here...</p>
        ) : (
          <div>
            <p className="text-gray-600 mb-2">
              <span className="font-medium text-medical-600">Click to upload</span> or drag and drop
            </p>
            <p className="text-sm text-gray-500">
              X-rays, lab reports, clinical notes (PDF, Images, Text)
            </p>
            <p className="text-xs text-gray-400 mt-1">Max file size: 10MB</p>
          </div>
        )}
      </div>

      {/* Supported File Types */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <div className="flex items-start">
          <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">Supported File Types:</p>
            <div className="grid grid-cols-2 gap-2 text-blue-700">
              <div>• Medical Images (JPEG, PNG, TIFF)</div>
              <div>• Lab Reports (PDF)</div>
              <div>• Clinical Notes (TXT, DOC)</div>
              <div>• DICOM Files (DCM)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Uploaded Files List */}
      {files.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">
            Uploaded Files ({files.length})
          </h3>
          <div className="space-y-3">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border-l-4 border-green-400"
              >
                <div className="flex items-center flex-1 min-w-0">
                  {getFileIcon(file.type)}
                  <div className="ml-3 flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {file.name}
                    </p>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>{formatFileSize(file.size)}</span>
                      <span>•</span>
                      <span>{getFileTypeLabel(file.type)}</span>
                      <span>•</span>
                      <span className="text-green-600 font-medium">Ready for AI Analysis</span>
                    </div>
                  </div>
                </div>
                
                {file.preview && (
                  <div className="ml-3">
                    <img
                      src={file.preview}
                      alt="Preview"
                      className="h-10 w-10 object-cover rounded border"
                    />
                  </div>
                )}
                
                <div className="ml-3 flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <button
                    onClick={() => removeFile(file.id)}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Upload Success Message */}
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              <span className="text-green-800 font-medium">
                All files ready for AI analysis - no server upload required!
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default FileUploadZone