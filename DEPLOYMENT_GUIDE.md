# VitalsVantage Deployment Guide

## 🚀 Production Deployment

### Prerequisites
- Node.js 18+ 
- Docker (optional)
- MongoDB (for production) or SQLite (for development)
- SSL Certificate (for HTTPS)

### Environment Configuration

#### Backend (.env)
```bash
NODE_ENV=production
PORT=3001
MONGODB_URI=mongodb://your-mongodb-server:27017/vitalsvantage
JWT_SECRET=your-super-secure-jwt-secret-key
JWT_EXPIRES_IN=7d
CORS_ORIGIN=https://your-domain.com
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=10485760
```

#### Frontend (.env)
```bash
VITE_API_URL=https://your-api-domain.com/api
VITE_APP_NAME=VitalsVantage
VITE_APP_VERSION=1.0.0
```

### Docker Deployment

#### 1. Production Docker Compose
```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongodb:27017/vitalsvantage
    depends_on:
      - mongodb
    restart: unless-stopped

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./ssl:/etc/ssl/certs
    restart: unless-stopped

  mongodb:
    image: mongo:7
    ports:
      - "27017:27017"
    environment:
      - MONGO_INITDB_ROOT_USERNAME=admin
      - MONGO_INITDB_ROOT_PASSWORD=secure_password
      - MONGO_INITDB_DATABASE=vitalsvantage
    volumes:
      - mongodb_data:/data/db
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/ssl/certs
    depends_on:
      - frontend
      - backend
    restart: unless-stopped

volumes:
  mongodb_data:
```

#### 2. Production Dockerfile (Backend)
```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS runtime

WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .

RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

USER nodejs

EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3001/api/health || exit 1

CMD ["npm", "start"]
```

#### 3. Production Dockerfile (Frontend)
```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine AS runtime

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80 443

CMD ["nginx", "-g", "daemon off;"]
```

### Manual Deployment

#### 1. Server Setup (Ubuntu/Debian)
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Install PM2 for process management
sudo npm install -g pm2

# Install Nginx
sudo apt install -y nginx
```

#### 2. Application Deployment
```bash
# Clone repository
git clone https://github.com/your-org/vitalsvantage.git
cd vitalsvantage

# Backend setup
cd backend
npm install --production
cp .env.example .env
# Edit .env with production values

# Frontend setup
cd ../frontend
npm install
npm run build

# Copy built files to web server
sudo cp -r dist/* /var/www/html/
```

#### 3. PM2 Configuration
```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'vitalsvantage-backend',
    script: './backend/src/server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3001
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
}
```

```bash
# Start with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

#### 4. Nginx Configuration
```nginx
# /etc/nginx/sites-available/vitalsvantage
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /path/to/your/certificate.crt;
    ssl_certificate_key /path/to/your/private.key;

    # Frontend
    location / {
        root /var/www/html;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # File uploads
    location /uploads {
        proxy_pass http://localhost:3001;
        client_max_body_size 10M;
    }
}
```

### Cloud Deployment Options

#### AWS Deployment
1. **EC2 + RDS + S3**
   - EC2 for application servers
   - RDS MongoDB for database
   - S3 for file storage
   - CloudFront for CDN

2. **ECS + Fargate**
   - Containerized deployment
   - Auto-scaling
   - Load balancing

#### Google Cloud Platform
1. **Compute Engine + Cloud SQL**
2. **Cloud Run** (serverless containers)
3. **GKE** (Kubernetes)

#### Microsoft Azure
1. **App Service + Cosmos DB**
2. **Container Instances**
3. **AKS** (Kubernetes)

### Security Considerations

#### 1. SSL/TLS Configuration
```bash
# Let's Encrypt SSL
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

#### 2. Firewall Setup
```bash
# UFW configuration
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

#### 3. Security Headers
```nginx
# Add to Nginx config
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
```

### Monitoring & Logging

#### 1. Application Monitoring
```bash
# PM2 monitoring
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 30
```

#### 2. System Monitoring
```bash
# Install monitoring tools
sudo apt install htop iotop nethogs
```

#### 3. Log Management
```bash
# Logrotate configuration
sudo nano /etc/logrotate.d/vitalsvantage
```

### Backup Strategy

#### 1. Database Backup
```bash
# MongoDB backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --db vitalsvantage --out /backups/mongodb_$DATE
tar -czf /backups/mongodb_$DATE.tar.gz /backups/mongodb_$DATE
rm -rf /backups/mongodb_$DATE
```

#### 2. File Backup
```bash
# Application files backup
rsync -av /path/to/vitalsvantage/ /backups/app_backup/
```

### Performance Optimization

#### 1. Frontend Optimization
- Enable gzip compression
- Use CDN for static assets
- Implement caching strategies
- Optimize images and assets

#### 2. Backend Optimization
- Database indexing
- Connection pooling
- Caching (Redis)
- Load balancing

### Health Checks

#### 1. Application Health
```bash
# Health check script
#!/bin/bash
curl -f http://localhost:3001/api/health || exit 1
curl -f http://localhost/health || exit 1
```

#### 2. Automated Monitoring
- Set up Uptime Robot or similar
- Configure alerts for downtime
- Monitor resource usage

### Troubleshooting

#### Common Issues
1. **Port conflicts**: Check if ports 3001/5173 are available
2. **Permission errors**: Ensure proper file permissions
3. **Memory issues**: Monitor RAM usage, consider upgrading
4. **Database connection**: Verify MongoDB connection string

#### Debug Commands
```bash
# Check application logs
pm2 logs vitalsvantage-backend

# Check system resources
htop
df -h
free -m

# Check network connections
netstat -tulpn | grep :3001
```

This deployment guide provides comprehensive instructions for deploying VitalsVantage in production environments with proper security, monitoring, and backup strategies.