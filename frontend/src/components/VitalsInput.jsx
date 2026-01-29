import { Activity, Heart, Thermometer, Wind } from 'lucide-react'

const VitalsInput = ({ vitals, setVitals }) => {
  const handleVitalChange = (category, field, value) => {
    setVitals(prev => ({
      ...prev,
      [category]: typeof prev[category] === 'object' 
        ? { ...prev[category], [field]: value }
        : value
    }))
  }

  const vitalRanges = {
    heartRate: { min: 60, max: 100, unit: 'bpm' },
    temperature: { min: 97, max: 99, unit: '°F' },
    respiratoryRate: { min: 12, max: 20, unit: '/min' },
    oxygenSaturation: { min: 95, max: 100, unit: '%' },
    systolic: { min: 90, max: 140, unit: 'mmHg' },
    diastolic: { min: 60, max: 90, unit: 'mmHg' }
  }

  const getVitalStatus = (value, range) => {
    if (!value || !range) return 'normal'
    const numValue = parseFloat(value)
    if (numValue < range.min || numValue > range.max) return 'abnormal'
    return 'normal'
  }

  const getStatusColor = (status) => {
    return status === 'abnormal' ? 'text-red-600' : 'text-green-600'
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center mb-4">
        <Activity className="h-5 w-5 text-medical-600 mr-2" />
        <h2 className="text-lg font-semibold text-gray-900">Vital Signs</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Blood Pressure */}
        <div className="col-span-full">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Blood Pressure
          </label>
          <div className="flex items-center space-x-2">
            <div className="flex-1">
              <input
                type="number"
                placeholder="Systolic"
                className={`input-field ${
                  getVitalStatus(vitals.bloodPressure.systolic, vitalRanges.systolic) === 'abnormal'
                    ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                    : ''
                }`}
                value={vitals.bloodPressure.systolic}
                onChange={(e) => handleVitalChange('bloodPressure', 'systolic', e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                Normal: {vitalRanges.systolic.min}-{vitalRanges.systolic.max} {vitalRanges.systolic.unit}
              </p>
            </div>
            <span className="text-gray-500 font-medium">/</span>
            <div className="flex-1">
              <input
                type="number"
                placeholder="Diastolic"
                className={`input-field ${
                  getVitalStatus(vitals.bloodPressure.diastolic, vitalRanges.diastolic) === 'abnormal'
                    ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                    : ''
                }`}
                value={vitals.bloodPressure.diastolic}
                onChange={(e) => handleVitalChange('bloodPressure', 'diastolic', e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                Normal: {vitalRanges.diastolic.min}-{vitalRanges.diastolic.max} {vitalRanges.diastolic.unit}
              </p>
            </div>
          </div>
        </div>

        {/* Heart Rate */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Heart className="h-4 w-4 inline mr-1" />
            Heart Rate
          </label>
          <input
            type="number"
            placeholder="bpm"
            className={`input-field ${
              getVitalStatus(vitals.heartRate, vitalRanges.heartRate) === 'abnormal'
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : ''
            }`}
            value={vitals.heartRate}
            onChange={(e) => handleVitalChange('heartRate', null, e.target.value)}
          />
          <p className="text-xs text-gray-500 mt-1">
            Normal: {vitalRanges.heartRate.min}-{vitalRanges.heartRate.max} {vitalRanges.heartRate.unit}
          </p>
        </div>

        {/* Temperature */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Thermometer className="h-4 w-4 inline mr-1" />
            Temperature
          </label>
          <input
            type="number"
            step="0.1"
            placeholder="°F"
            className={`input-field ${
              getVitalStatus(vitals.temperature, vitalRanges.temperature) === 'abnormal'
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : ''
            }`}
            value={vitals.temperature}
            onChange={(e) => handleVitalChange('temperature', null, e.target.value)}
          />
          <p className="text-xs text-gray-500 mt-1">
            Normal: {vitalRanges.temperature.min}-{vitalRanges.temperature.max} {vitalRanges.temperature.unit}
          </p>
        </div>

        {/* Respiratory Rate */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Wind className="h-4 w-4 inline mr-1" />
            Respiratory Rate
          </label>
          <input
            type="number"
            placeholder="/min"
            className={`input-field ${
              getVitalStatus(vitals.respiratoryRate, vitalRanges.respiratoryRate) === 'abnormal'
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : ''
            }`}
            value={vitals.respiratoryRate}
            onChange={(e) => handleVitalChange('respiratoryRate', null, e.target.value)}
          />
          <p className="text-xs text-gray-500 mt-1">
            Normal: {vitalRanges.respiratoryRate.min}-{vitalRanges.respiratoryRate.max} {vitalRanges.respiratoryRate.unit}
          </p>
        </div>

        {/* Oxygen Saturation */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Activity className="h-4 w-4 inline mr-1" />
            Oxygen Saturation
          </label>
          <input
            type="number"
            placeholder="%"
            className={`input-field ${
              getVitalStatus(vitals.oxygenSaturation, vitalRanges.oxygenSaturation) === 'abnormal'
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : ''
            }`}
            value={vitals.oxygenSaturation}
            onChange={(e) => handleVitalChange('oxygenSaturation', null, e.target.value)}
          />
          <p className="text-xs text-gray-500 mt-1">
            Normal: {vitalRanges.oxygenSaturation.min}-{vitalRanges.oxygenSaturation.max} {vitalRanges.oxygenSaturation.unit}
          </p>
        </div>

        {/* Weight */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Weight
          </label>
          <input
            type="number"
            placeholder="lbs"
            className="input-field"
            value={vitals.weight}
            onChange={(e) => handleVitalChange('weight', null, e.target.value)}
          />
          <p className="text-xs text-gray-500 mt-1">Pounds (lbs)</p>
        </div>

        {/* Height */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Height
          </label>
          <input
            type="number"
            placeholder="inches"
            className="input-field"
            value={vitals.height}
            onChange={(e) => handleVitalChange('height', null, e.target.value)}
          />
          <p className="text-xs text-gray-500 mt-1">Inches</p>
        </div>
      </div>

      {/* Vital Signs Summary */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-sm font-medium text-gray-900 mb-2">Vital Signs Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
          {vitals.bloodPressure.systolic && vitals.bloodPressure.diastolic && (
            <div className="flex justify-between">
              <span>BP:</span>
              <span className={getStatusColor(
                getVitalStatus(vitals.bloodPressure.systolic, vitalRanges.systolic) === 'abnormal' ||
                getVitalStatus(vitals.bloodPressure.diastolic, vitalRanges.diastolic) === 'abnormal'
                  ? 'abnormal' : 'normal'
              )}>
                {vitals.bloodPressure.systolic}/{vitals.bloodPressure.diastolic}
              </span>
            </div>
          )}
          {vitals.heartRate && (
            <div className="flex justify-between">
              <span>HR:</span>
              <span className={getStatusColor(getVitalStatus(vitals.heartRate, vitalRanges.heartRate))}>
                {vitals.heartRate} bpm
              </span>
            </div>
          )}
          {vitals.temperature && (
            <div className="flex justify-between">
              <span>Temp:</span>
              <span className={getStatusColor(getVitalStatus(vitals.temperature, vitalRanges.temperature))}>
                {vitals.temperature}°F
              </span>
            </div>
          )}
          {vitals.respiratoryRate && (
            <div className="flex justify-between">
              <span>RR:</span>
              <span className={getStatusColor(getVitalStatus(vitals.respiratoryRate, vitalRanges.respiratoryRate))}>
                {vitals.respiratoryRate}/min
              </span>
            </div>
          )}
          {vitals.oxygenSaturation && (
            <div className="flex justify-between">
              <span>O2 Sat:</span>
              <span className={getStatusColor(getVitalStatus(vitals.oxygenSaturation, vitalRanges.oxygenSaturation))}>
                {vitals.oxygenSaturation}%
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default VitalsInput