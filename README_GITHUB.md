# 🏥 VitalsVantage - AI-Powered Healthcare Platform

[![Deploy Status](https://img.shields.io/badge/deploy-ready-brightgreen)](https://github.com/yourusername/vitalsvantage)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)

> **Production-Ready Healthcare AI Platform** - Multimodal patient data analysis with intelligent clinical decision support.

## 🚀 Quick Deploy

### One-Click Deploy Options

#### Deploy to Heroku
[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/yourusername/vitalsvantage)

#### Deploy to Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/vitalsvantage)

#### Deploy to Railway
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template/vitalsvantage)

### Manual Deployment

```bash
# Clone the repository
git clone https://github.com/yourusername/vitalsvantage.git
cd vitalsvantage

# Quick setup (Windows)
deploy.bat

# Quick setup (Linux/Mac)
chmod +x deploy.sh
./deploy.sh

# Or manual setup
cd backend && npm install && npm start &
cd ../frontend && npm install && npm run build && npm run start
```

## 🌟 Features

- 🤖 **AI-Powered Analysis** - Intelligent patient data processing
- 📊 **Multimodal Input** - Images, PDFs, text, and vital signs
- 📈 **Real-time Dashboard** - Live patient monitoring and analytics
- 🔒 **Secure Authentication** - Role-based access control
- 📱 **Responsive Design** - Works on all devices
- 🚀 **Production Ready** - Optimized for deployment
- 📋 **Export Reports** - Professional PDF/HTML reports
- 🧬 **Synthetic Data** - Generate test datasets for training

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   AI Engine     │
│   (React/Vite)  │◄──►│   (Node.js)     │◄──►│   (Analysis)    │
│   Port: 5173    │    │   Port: 3001    │    │   (Processing)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📋 Prerequisites

- **Node.js** 18+ 
- **npm** or **yarn**
- **Git**
- **Docker** (optional)

## ⚙️ Environment Setup

### Backend Configuration
Create `backend/.env`:
```env
NODE_ENV=production
PORT=3001
JWT_SECRET=your-super-secure-jwt-secret-key
JWT_EXPIRES_IN=7d
PRODUCTION_MODE=true
CORS_ORIGIN=https://your-frontend-domain.com
```

### Frontend Configuration
Create `frontend/.env`:
```env
VITE_API_URL=https://your-backend-domain.com/api
VITE_APP_NAME=VitalsVantage
VITE_APP_VERSION=1.0.0
```

## 🐳 Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

## 🔧 Development

```bash
# Install dependencies
npm install

# Start development servers
npm run dev:backend &
npm run dev:frontend

# Run tests
npm test

# Build for production
npm run build
```

## 📊 API Documentation

Once deployed, visit:
- **API Docs**: `https://your-domain.com/api-docs`
- **Health Check**: `https://your-domain.com/api/health`

### Key Endpoints
- `POST /api/auth/login` - User authentication
- `POST /api/patient/upload` - Upload patient data
- `GET /api/analysis/{id}` - Get analysis results
- `GET /api/admin/metrics` - System metrics

## 🧪 Testing

```bash
# Test backend API
cd backend && npm test

# Test login system
node test-login.js

# Test patient upload
curl -X POST http://localhost:3001/api/patient/upload
```

## 🚀 Deployment Platforms

### Heroku
```bash
# Install Heroku CLI
npm install -g heroku

# Login and create app
heroku login
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret

# Deploy
git push heroku main
```

### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### AWS/DigitalOcean/Railway
See detailed deployment guides in `/docs/deployment/`

## 🔒 Security

- ✅ JWT Authentication
- ✅ Rate Limiting
- ✅ CORS Protection
- ✅ Helmet Security Headers
- ✅ Input Validation
- ✅ Environment Variables

## 📈 Performance

- ✅ Compression Middleware
- ✅ Static File Optimization
- ✅ Build Optimization
- ✅ Caching Headers
- ✅ Graceful Shutdown

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📧 **Email**: support@vitalsvantage.com
- 💬 **Issues**: [GitHub Issues](https://github.com/yourusername/vitalsvantage/issues)
- 📖 **Docs**: [Documentation](https://docs.vitalsvantage.com)

## 🙏 Acknowledgments

- Built with React, Node.js, and modern web technologies
- AI analysis powered by advanced algorithms
- Designed for healthcare professionals

---

**⭐ Star this repository if you find it helpful!**