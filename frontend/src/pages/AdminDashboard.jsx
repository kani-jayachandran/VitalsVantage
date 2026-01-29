import { useState, useEffect } from 'react'
import { 
  Users, 
  Activity, 
  TrendingUp, 
  AlertTriangle,
  BarChart3,
  PieChart,
  Calendar,
  Clock,
  CheckCircle,
  Server
} from 'lucide-react'
import { Line, Bar, Doughnut } from 'react-chartjs-2'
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
import { 
  dashboardStats, 
  chartData, 
  systemAlerts, 
  recentActivities,
  samplePatients 
} from '../services/fakeData'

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

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState({
    overview: {
      totalUsers: 45,
      totalPatients: dashboardStats.totalPatients,
      totalAnalyses: 89,
      recentUploads: dashboardStats.todayAdmissions
    },
    analysisStats: {
      successful: 156,
      failed: 8,
      pending: 12,
      avgProcessingTime: '3.2s'
    },
    systemHealth: {
      uptime: dashboardStats.systemUptime,
      cpuUsage: '45%',
      memoryUsage: '67%',
      diskUsage: '23%'
    },
    userStats: {},
    trends: {
      dailyUploads: [],
      riskDistribution: {}
    }
  })
  const [alerts, setAlerts] = useState(systemAlerts)
  const [activities, setActivities] = useState(recentActivities)

  useEffect(() => {
    // Mock admin metrics data
    const mockMetrics = {
      overview: {
        totalUsers: 15,
        totalPatients: 42,
        totalAnalyses: 38,
        recentUploads: 7
      },
      analysisStats: {
        completed: 32,
        processing: 4,
        pending: 2,
        failed: 0
      },
      userStats: {
        doctor: 12,
        admin: 3
      },
      trends: {
        dailyUploads: [
          { _id: '2024-01-25', count: 3 },
          { _id: '2024-01-26', count: 5 },
          { _id: '2024-01-27', count: 2 },
          { _id: '2024-01-28', count: 4 },
          { _id: '2024-01-29', count: 7 }
        ],
        riskDistribution: {
          low: 18,
          medium: 15,
          high: 4,
          critical: 1
        }
      }
    }
    setMetrics(mockMetrics)
  }, [])

  // Chart configurations
  const dailyUploadsData = {
    labels: metrics.trends.dailyUploads.map(item => 
      new Date(item._id).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    ),
    datasets: [
      {
        label: 'Daily Uploads',
        data: metrics.trends.dailyUploads.map(item => item.count),
        borderColor: 'rgb(14, 165, 233)',
        backgroundColor: 'rgba(14, 165, 233, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  }

  const analysisStatusData = {
    labels: Object.keys(metrics.analysisStats),
    datasets: [
      {
        label: 'Analysis Status',
        data: Object.values(metrics.analysisStats),
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 191, 36, 0.8)',
          'rgba(156, 163, 175, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ],
        borderColor: [
          'rgb(34, 197, 94)',
          'rgb(251, 191, 36)',
          'rgb(156, 163, 175)',
          'rgb(239, 68, 68)'
        ],
        borderWidth: 2
      }
    ]
  }

  const riskDistributionData = {
    labels: ['Low Risk', 'Medium Risk', 'High Risk', 'Critical'],
    datasets: [
      {
        data: Object.values(metrics.trends.riskDistribution),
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
      }
    ]
  }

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

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">System overview and analytics</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.overview.totalUsers}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Activity className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Patients</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.overview.totalPatients}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BarChart3 className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Analyses</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.overview.totalAnalyses}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Recent Uploads</p>
              <p className="text-2xl font-bold text-gray-900">{metrics.overview.recentUploads}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Daily Uploads Trend */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center mb-4">
            <Calendar className="h-5 w-5 text-medical-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Daily Upload Trends</h2>
          </div>
          <div className="h-64">
            <Line data={dailyUploadsData} options={chartOptions} />
          </div>
        </div>

        {/* Analysis Status */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center mb-4">
            <BarChart3 className="h-5 w-5 text-medical-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Analysis Status</h2>
          </div>
          <div className="h-64">
            <Bar data={analysisStatusData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Risk Distribution and System Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Risk Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center mb-4">
            <PieChart className="h-5 w-5 text-medical-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Risk Distribution</h2>
          </div>
          <div className="h-64">
            <Doughnut data={riskDistributionData} options={doughnutOptions} />
          </div>
        </div>

        {/* System Health */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center mb-4">
            <Server className="h-5 w-5 text-medical-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">System Health</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                <span className="text-sm font-medium text-gray-900">API Server</span>
              </div>
              <span className="text-sm text-green-600 font-medium">Online</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                <span className="text-sm font-medium text-gray-900">AI Engine</span>
              </div>
              <span className="text-sm text-green-600 font-medium">Active</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                <span className="text-sm font-medium text-gray-900">File Storage</span>
              </div>
              <span className="text-sm text-green-600 font-medium">Available</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-yellow-600 mr-2" />
                <span className="text-sm font-medium text-gray-900">Database</span>
              </div>
              <span className="text-sm text-green-600 font-medium">Production Mode</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent System Activity</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-900">Patient analysis completed - VV000003</span>
              </div>
              <span className="text-xs text-gray-500">2 minutes ago</span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-900">New patient data uploaded - VV000004</span>
              </div>
              <span className="text-xs text-gray-500">15 minutes ago</span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-900">AI model updated to version 2.1.3</span>
              </div>
              <span className="text-xs text-gray-500">1 hour ago</span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-900">New user registered - Dr. Sarah Wilson</span>
              </div>
              <span className="text-xs text-gray-500">3 hours ago</span>
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-900">System backup completed successfully</span>
              </div>
              <span className="text-xs text-gray-500">6 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard