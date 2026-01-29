import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Activity, 
  Brain, 
  FileText, 
  Shield, 
  Zap, 
  Users,
  ArrowRight,
  CheckCircle,
  Heart,
  Stethoscope
} from 'lucide-react'

const LandingPage = () => {
  const features = [
    {
      icon: Brain,
      title: 'Multimodal AI Integration',
      description: 'Combine X-rays, lab reports, EHR notes, and vitals into one intelligent system.'
    },
    {
      icon: Activity,
      title: 'Agentic Clinical Co-Pilot',
      description: 'Acts as a smart assistant supporting doctors with real-time insights and recommendations.'
    },
    {
      icon: FileText,
      title: 'Automated Data Summarization',
      description: 'Converts complex medical data into clear and concise patient summaries.'
    },
    {
      icon: Zap,
      title: 'Reduced Documentation Burden',
      description: 'Automates report generation and record updates to minimize clinician workload.'
    }
  ]

  const stats = [
    { label: 'Faster Diagnosis', value: '40%' },
    { label: 'Reduced Errors', value: '60%' },
    { label: 'Time Saved', value: '2.5hrs' },
    { label: 'Patient Satisfaction', value: '95%' }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Activity className="h-8 w-8 text-medical-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">VitalsVantage</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/dashboard"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Dashboard
              </Link>
              <Link
                to="/dashboard"
                className="bg-medical-600 hover:bg-medical-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-medical-50 to-teal-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              VitalsVantage
              <span className="block text-medical-600">AI Clinical Co-Pilot</span>
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Empowering healthcare professionals with intelligent multimodal AI analysis 
              for smarter clinical decisions in rural and critical care environments.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                to="/dashboard"
                className="bg-medical-600 hover:bg-medical-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center justify-center transition-colors"
              >
                Access Dashboard
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/architecture"
                className="border border-medical-600 text-medical-600 hover:bg-medical-50 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View Application
              </Link>
            </motion.div>
          </div>
        </div>
        
        {/* Floating medical icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Heart className="absolute top-20 left-10 h-8 w-8 text-medical-200 animate-pulse" />
          <Stethoscope className="absolute top-40 right-20 h-6 w-6 text-teal-200 animate-pulse" />
          <Activity className="absolute bottom-20 left-20 h-10 w-10 text-medical-300 animate-pulse" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl md:text-4xl font-bold text-medical-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Intelligent Healthcare Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered platform integrates seamlessly with existing healthcare workflows 
              to provide actionable insights and reduce physician burnout.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 bg-medical-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-medical-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Addressing Critical Healthcare Challenges
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-red-500 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Physician Burnout Crisis</h3>
                    <p className="text-gray-600">Over 50% of physicians report burnout due to excessive documentation and administrative tasks.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-red-500 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Fragmented Medical Data</h3>
                    <p className="text-gray-600">Critical patient information scattered across multiple systems leads to delayed diagnoses.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-red-500 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Rural Healthcare Access</h3>
                    <p className="text-gray-600">Limited specialist availability in rural areas affects quality of care and patient outcomes.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-medical-100 to-teal-100 p-8 rounded-2xl">
              <div className="text-center">
                <Users className="h-16 w-16 text-medical-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Solution</h3>
                <p className="text-gray-700">
                  VitalsVantage bridges the gap between complex medical data and actionable insights, 
                  enabling healthcare professionals to make informed decisions quickly and confidently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-medical-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Healthcare Practice?
          </h2>
          <p className="text-xl text-medical-100 mb-8 max-w-3xl mx-auto">
            Join thousands of healthcare professionals who trust VitalsVantage 
            to enhance their clinical decision-making process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/dashboard"
              className="bg-white text-medical-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Access Dashboard
            </Link>
            <Link
              to="/architecture"
              className="border border-white text-white hover:bg-medical-700 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              View Architecture
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Activity className="h-8 w-8 text-medical-400" />
              <span className="ml-2 text-xl font-bold">VitalsVantage</span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 VitalsVantage. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage