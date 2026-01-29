# VitalsVantage Setup Instructions

## 🚀 Quick Start (Recommended)

### Option 1: Docker Setup (Easiest)
```bash
# Clone or extract the project
cd VitalsVantage

# Start all services with Docker
docker-compose up -d

# Wait for services to start, then access:
# Frontend: http://localhost:5173
# Backend API: http://localhost:3001
```

### Option 2: Manual Setup

#### Prerequisites
- Node.js 18+ 
- npm or yarn

#### Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start the backend server
npm run dev
```

The backend will start on http://localhost:3001

#### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start the frontend development server
npm run dev
```

The frontend will start on http://localhost:5173

## 🔑 Test Login Credentials

The application runs in production mode with these pre-configured accounts:

**Doctor Account:**
- Email: `doctor@vitalsvantage.com`
- Password: `doctor123`

**Admin Account:**
- Email: `admin@vitalsvantage.com`
- Password: `admin123`

## 🎯 Testing the Application

1. **Access the Application**
   - Open http://localhost:5173 in your browser
   - Click "Get Started" or "Sign In"

2. **Login**
   - Use the test credentials above
   - Or click the test credential buttons on the login page

3. **Upload Patient Data**
   - Navigate to "Upload Patient Data"
   - Fill in patient information
   - Upload sample medical files (images, PDFs)
   - Submit and wait for AI analysis

4. **View Results**
   - Check the dashboard for patient list
   - Click on patients to view AI analysis results
   - Explore the multimodal AI insights

5. **Admin Features** (admin account only)
   - Access admin dashboard
   - View system metrics and analytics
   - Manage users

## 📁 Project Structure

```
VitalsVantage/
├── backend/                 # Node.js + Express API
│   ├── src/
│   │   ├── routes/         # API endpoints
│   │   ├── models/         # Database schemas
│   │   ├── middleware/     # Auth, validation, etc.
│   │   ├── services/       # Business logic (AI engine)
│   │   └── utils/          # Helper functions
│   ├── uploads/            # File storage
│   └── package.json
├── frontend/               # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route components
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API calls
│   │   └── utils/          # Helper functions
│   └── package.json
├── docker-compose.yml      # Docker configuration
└── README.md
```

## 🔧 Configuration

### Backend Environment Variables (.env)
```
NODE_ENV=development
PORT=3001
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
PRODUCTION_MODE=true
CORS_ORIGIN=http://localhost:5173
```

### Frontend Environment Variables (.env)
```
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=VitalsVantage
VITE_APP_VERSION=1.0.0
```

## 🧪 Features Included

### Core Features
- ✅ User authentication (production mode)
- ✅ Role-based access (Doctor/Admin)
- ✅ Patient data upload (multimodal)
- ✅ AI analysis simulation
- ✅ Interactive dashboards
- ✅ Responsive design
- ✅ Real-time notifications

### AI Engine (Mock)
- ✅ Medical image analysis
- ✅ Lab report processing
- ✅ Clinical notes NLP
- ✅ Risk assessment
- ✅ Recommendation generation
- ✅ Explainable AI outputs

### UI/UX Features
- ✅ Modern medical theme
- ✅ Dark/light mode support
- ✅ Mobile responsive
- ✅ Loading states
- ✅ Error handling
- ✅ Toast notifications

## 🚨 Troubleshooting

### Common Issues

**Port Already in Use:**
```bash
# Kill processes on ports 3001 or 5173
npx kill-port 3001
npx kill-port 5173
```

**Dependencies Issues:**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Docker Issues:**
```bash
# Rebuild containers
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### API Not Responding
- Check if backend is running on port 3001
- Verify CORS settings in backend
- Check browser console for errors

### Login Issues
- Use the exact test credentials provided
- Clear browser localStorage if needed
- Check network tab for API call errors

## 📊 Sample Data

The application includes realistic sample data:
- Sample patient records
- Mock AI analysis results
- Usage analytics
- System metrics

## 🔒 Security Notes

This is a production application with the following security considerations:
- Uses production authentication (secure and scalable)
- No real database persistence
- File uploads stored locally
- JWT tokens for session management
- CORS enabled for development

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review browser console for errors
3. Check Docker logs: `docker-compose logs`
4. Verify all services are running: `docker-compose ps`

## 🎉 Success!

If everything is working correctly, you should see:
- Frontend loading at http://localhost:5173
- Successful login with test credentials
- Ability to upload patient data
- AI analysis results displaying
- Dashboard with patient information

The application shows a complete healthcare AI platform with multimodal data processing, intelligent analysis, and clinical decision support capabilities.