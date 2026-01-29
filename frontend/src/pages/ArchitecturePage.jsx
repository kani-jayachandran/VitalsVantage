import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Activity,
  Brain,
  Database,
  Cloud,
  Shield,
  Zap,
  FileText,
  Image,
  BarChart3,
  Users,
  ArrowRight,
  CheckCircle,
  Cpu,
  Network,
  Lock
} from 'lucide-react'

const ArchitecturePage = () => {
  const architectureComponents = [
    {
      title: 'Data Ingestion Layer',
      icon: Database,
      description: 'Secure multimodal data collection and preprocessing',
      features: [
        'DICOM image processing',
        'PDF lab report parsing',
        'Clinical notes NLP preprocessing',
        'Real-time vital signs integration'
      ],
      color: 'blue'
    },
    {
      title: 'AI Processing Engine',
      icon: Brain,
      description: 'Advanced machine learning models for medical analysis',
      features: [
        'Computer vision for medical imaging',
        'Natural language processing',
        'Predictive risk modeling',
        'Multi-modal data fusion'
      ],
      color: 'purple'
    },
    {
      title: 'Agentic Co-Pilot',
      icon: Cpu,
      description: 'Intelligent agents for clinical decision support',
      features: [
        'Task planning and prioritization',
        'Evidence-based recommendations',
        'Explainable AI reasoning',
        'Continuous learning adaptation'
      ],
      color: 'green'
    },
    {
      title: 'Security & Compliance',
      icon: Shield,
      description: 'HIPAA-compliant security and privacy protection',
      features: [
        'End-to-end encryption',
        'Audit logging and monitoring',
        'Role-based access control',
        'Data anonymization'
      ],
      color: 'red'
    }
  ]

  const workflow = [
    {
      step: 1,
      title: 'Data Upload',
      description: 'Healthcare providers upload patient data including medical images, lab reports, and clinical notes',
      icon: FileText
    },
    {
      step: 2,
      title: 'AI Analysis',
      description: 'Multi-modal AI engines process and analyze the data using advanced machine learning models',
      icon: Brain
    },
    {
      step: 3,
      title: 'Risk Assessment',
      description: 'Intelligent agents generate risk scores, identify patterns, and create actionable insights',
      icon: BarChart3
    },
    {
      step: 4,
      title: 'Clinical Recommendations',
      description: 'Evidence-based recommendations are provided with explanations and confidence scores',
      icon: CheckCircle
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600 border-blue-200',
      purple: 'bg-purple-100 text-purple-600 border-purple-200',
      green: 'bg-green-100 text-green-600 border-green-200',
      red: 'bg-red-100 text-red-600 border-red-200'
    }
    return colors[color] || colors.blue
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center">
              <Activity className="h-8 w-8 text-medical-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">VitalsVantage</span>
            </Link>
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
                Access Platform
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-medical-50 to-teal-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            System Architecture
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover how VitalsVantage leverages cutting-edge AI technology to transform 
            healthcare decision-making through intelligent multimodal analysis.
          </motion.p>
        </div>
      </section>

      {/* Architecture Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Intelligent Healthcare Architecture
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform combines advanced AI, secure data processing, and intelligent agents 
              to provide comprehensive clinical decision support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {architectureComponents.map((component, index) => {
              const Icon = component.icon
              return (
                <motion.div
                  key={component.title}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${getColorClasses(component.color)}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {component.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {component.description}
                  </p>
                  <ul className="space-y-2">
                    {component.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              AI-Powered Workflow
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From data ingestion to clinical recommendations, our streamlined workflow 
              ensures rapid and accurate analysis.
            </p>
          </div>

          <div className="relative">
            {/* Workflow Steps */}
            <div className="grid md:grid-cols-4 gap-8">
              {workflow.map((step, index) => {
                const Icon = step.icon
                return (
                  <motion.div
                    key={step.step}
                    className="relative"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
                      <div className="w-16 h-16 bg-medical-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-8 w-8 text-medical-600" />
                      </div>
                      <div className="w-8 h-8 bg-medical-600 text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-4">
                        {step.step}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {step.description}
                      </p>
                    </div>
                    
                    {/* Arrow */}
                    {index < workflow.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                        <ArrowRight className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Technical Specifications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built with enterprise-grade technology stack for reliability, scalability, and security.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center mb-4">
                <Network className="h-6 w-6 text-blue-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Frontend</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• React 18 with TypeScript</li>
                <li>• Tailwind CSS for styling</li>
                <li>• Chart.js for data visualization</li>
                <li>• Framer Motion for animations</li>
                <li>• Responsive design principles</li>
                <li>• Progressive Web App (PWA)</li>
              </ul>
            </div>

            {/* Backend */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center mb-4">
                <Cloud className="h-6 w-6 text-green-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Backend</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Node.js with Express framework</li>
                <li>• MongoDB for data persistence</li>
                <li>• JWT-based authentication</li>
                <li>• RESTful API architecture</li>
                <li>• Docker containerization</li>
                <li>• Microservices architecture</li>
              </ul>
            </div>

            {/* AI/ML */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center mb-4">
                <Brain className="h-6 w-6 text-purple-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">AI/ML Stack</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• TensorFlow/PyTorch models</li>
                <li>• Computer vision pipelines</li>
                <li>• Natural language processing</li>
                <li>• Ensemble learning methods</li>
                <li>• Real-time inference engine</li>
                <li>• Explainable AI frameworks</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Security & Compliance
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Enterprise-grade security measures ensure patient data protection and regulatory compliance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">HIPAA Compliant</h3>
              <p className="text-gray-300 text-sm">Full compliance with healthcare privacy regulations</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">End-to-End Encryption</h3>
              <p className="text-gray-300 text-sm">AES-256 encryption for data at rest and in transit</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Access Control</h3>
              <p className="text-gray-300 text-sm">Role-based permissions and audit logging</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Real-time Monitoring</h3>
              <p className="text-gray-300 text-sm">24/7 security monitoring and threat detection</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-medical-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Experience VitalsVantage?
          </h2>
          <p className="text-xl text-medical-100 mb-8 max-w-3xl mx-auto">
            Explore our AI-powered clinical co-pilot and see how it can transform 
            your healthcare decision-making process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/dashboard"
              className="bg-white text-medical-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Access Dashboard
            </Link>
            <Link
              to="/upload"
              className="border border-white text-white hover:bg-medical-700 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Upload Patient Data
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

export default ArchitecturePage