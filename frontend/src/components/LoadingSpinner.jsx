import { Activity } from 'lucide-react'

const LoadingSpinner = ({ size = 'large', text = 'Loading...' }) => {
  const sizeClasses = {
    small: 'h-4 w-4',
    medium: 'h-6 w-6',
    large: 'h-8 w-8'
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="flex items-center space-x-2">
        <Activity className={`${sizeClasses[size]} text-medical-600 animate-pulse`} />
        <span className="text-gray-600 font-medium">{text}</span>
      </div>
    </div>
  )
}

export default LoadingSpinner