# VitalsVantage - Agentic Multimodal Clinical Co-Pilot

## 🏥 Project Overview

VitalsVantage is an AI-powered clinical decision support system designed for rural and critical care environments. It integrates multimodal patient data (medical images, lab reports, clinical notes) to provide intelligent recommendations and reduce physician workload.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (or use SQLite fallback)
- Docker (optional)

### Development Setup

1. **Clone and Install**
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

2. **Environment Configuration**
```bash
# Copy environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. **Start Development Servers**
```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
cd frontend
npm run dev
```

4. **Access Application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- API Docs: http://localhost:3001/api-docs

### Docker Setup (Alternative)
```bash
docker-compose up -d
```

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React + Vite, Tailwind CSS, Chart.js
- **Backend**: Node.js + Express, JWT Auth, Multer
- **Database**: MongoDB (SQLite fallback)
- **AI Engine**: Mock inference with realistic outputs

### Key Features
- 🔐 Role-based authentication (Doctor/Admin) - **PRODUCTION MODE AVAILABLE**
- 📤 Multimodal data upload (images, PDFs, text)
- 🤖 AI analysis pipeline with explainable results
- 📊 Interactive dashboards with real-time charts
- 🧬 **Synthetic Healthcare Data Generation** - 200+ realistic patients
- 📈 **Advanced Analytics Dashboard** - Risk analysis, trends, and insights
- 🛡️ Security layer with validation and rate limiting
- 📱 Fully responsive design

## 📁 Project Structure

```
VitalsVantage/
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Route components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API calls
│   │   ├── utils/         # Helper functions
│   │   └── types/         # TypeScript definitions
├── backend/
│   ├── src/
│   │   ├── controllers/   # Route handlers
│   │   ├── middleware/    # Auth, validation, etc.
│   │   ├── models/        # Database schemas
│   │   ├── routes/        # API endpoints
│   │   ├── services/      # Business logic
│   │   └── utils/         # Helper functions
└── shared/               # Shared types and utilities
```

## 🧬 Synthetic Data Dashboard

VitalsVantage includes a comprehensive synthetic healthcare data generation system:

### Features
- **200+ Realistic Patients**: AI-generated synthetic healthcare datasets
- **Medical Correlations**: Symptoms, vitals, and conditions follow real medical patterns
- **Risk Analysis**: Rule-based classification engine for patient risk assessment
- **Interactive Charts**: Risk distribution, daily trends, symptom frequency analysis
- **Patient Analysis Modal**: Detailed AI-powered risk assessment for each patient
- **Search & Filter**: Find patients by name, ID, location, or risk level
- **Export Capabilities**: Download complete datasets in JSON format
- **Medical Summaries**: AI-generated clinical summaries with recommendations

### Data Generation
The synthetic data generator creates medically accurate patient records including:
- **Patient Demographics**: Age, gender, location (rural/semi-urban)
- **Medical History**: Diabetes, hypertension, cardiac conditions, smoking history
- **Vital Signs**: Temperature, heart rate, blood pressure, oxygen saturation
- **Symptoms**: Correlated symptom patterns based on medical conditions
- **Lab Values**: Hemoglobin, WBC count, inflammatory markers
- **Risk Assessment**: Automated classification (Low, Medium, High, Critical)

### Analytics Dashboard
- **Risk Distribution Charts**: Visual breakdown of patient risk levels
- **Daily Visit Trends**: Patient visit patterns over time
- **Symptom Analysis**: Most common presenting symptoms
- **Age Distribution**: Age group and location distribution
- **Export Tools**: Download datasets for research and training

Access the Synthetic Data Dashboard at: `/synthetic-data`

## 🔑 Application Access

**No Authentication Required** - The application runs in production mode by default:
- Navigate directly to http://localhost:5173/dashboard
- Explore all features without login
- Access synthetic data dashboard at http://localhost:5173/synthetic-data

**Optional Test Credentials:**
- Email: doctor@vitalsvantage.com / Password: doctor123
- Email: admin@vitalsvantage.com / Password: admin123

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Patient Management
- `POST /api/patient/upload` - Upload patient data
- `GET /api/patient/list` - Get patient list
- `GET /api/patient/:id` - Get patient details

### AI Analysis
- `GET /api/analysis/:id` - Get analysis results
- `POST /api/analysis/rerun` - Rerun analysis

### Admin
- `GET /api/admin/metrics` - System metrics
- `GET /api/admin/users` - User management

## 🧪 Mock AI Engine

The system includes a sophisticated mock AI engine that simulates:
- Medical image analysis (X-ray interpretation)
- NLP processing of clinical notes
- Lab value analysis with abnormal flags
- Risk scoring and confidence metrics
- Explainable AI recommendations

## 🔒 Security Features

- JWT-based authentication
- Role-based access control
- File upload validation
- API rate limiting
- Input sanitization
- Environment variable protection

## 🎨 UI Features

- Clean medical-themed design
- Dark/light mode toggle
- Responsive layout for all devices
- Interactive charts and visualizations
- Toast notifications
- Loading states and error handling

## 📊 Sample Data

The application includes realistic sample data:
- Sample patient records
- Mock X-ray analysis results
- Simulated lab reports
- Usage analytics

## 🚀 Deployment

### Production Build
```bash
# Build frontend
cd frontend
npm run build

# Build backend
cd backend
npm run build
```

### Docker Production
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Email: support@vitalsvantage.com
- Documentation: [docs.vitalsvantage.com](https://docs.vitalsvantage.com)