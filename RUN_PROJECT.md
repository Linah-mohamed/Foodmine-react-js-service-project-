# How to Run the Foodmine Project

This is a microservices-based food ordering application with a React frontend and NestJS backend services.

## 📋 Prerequisites

Before running the project, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (v5.0 or higher) - Running locally or MongoDB Atlas connection string
- **Python 3** (for chatbot service, if using)

## 🏗️ Project Structure

```
Foodmine-react-js/
├── frontend/              # React frontend (port 3000)
├── services/
│   ├── api-gateway/       # API Gateway (port 5000)
│   ├── user-service/      # User service (port 3001)
│   ├── food-service/      # Food service (port 3002)
│   ├── order-service/     # Order service (port 3003)
│   ├── upload-service/    # Upload service (port 3004)
│   └── chat-service/      # Chat service (port 4000)
└── chatbot_model/         # Python chatbot (optional)
```

## 🚀 Quick Start Guide

### Step 1: Install Dependencies

Install dependencies for all services and frontend:

```bash
# Install root dependencies
npm install

# Install API Gateway dependencies
cd services/api-gateway
npm install
cd ../..

# Install User Service dependencies
cd services/user-service
npm install
cd ../..

# Install Food Service dependencies
cd services/food-service
npm install
cd ../..

# Install Order Service dependencies
cd services/order-service
npm install
cd ../..

# Install Upload Service dependencies
cd services/upload-service
npm install
cd ../..

# Install Chat Service dependencies
cd services/chat-service
npm install
cd ../..

# Install Frontend dependencies
cd frontend
npm install
cd ../..
```

### Step 2: Start MongoDB

Make sure MongoDB is running on your system:

**Option A: Local MongoDB**
```bash
# Windows (if installed as service, it should start automatically)
# Or start manually:
mongod

# macOS/Linux
sudo systemctl start mongod
# or
mongod
```

**Option B: MongoDB Atlas**
- Use your MongoDB Atlas connection string in environment variables

### Step 3: Set Up Environment Variables (Optional)

Create `.env` files in each service directory if you need custom configuration:

**services/user-service/.env** (optional)
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/foodmine
JWT_SECRET=your-secret-key
```

**services/food-service/.env** (optional)
```env
PORT=3002
MONGODB_URI=mongodb://localhost:27017/foodmine
FRONTEND_URL=http://localhost:3000
```

**services/order-service/.env** (optional)
```env
PORT=3003
MONGODB_URI=mongodb://localhost:27017/foodmine
FRONTEND_URL=http://localhost:3000
```

**services/api-gateway/.env** (optional)
```env
PORT=5000
USER_SERVICE_URL=http://localhost:3001
FOOD_SERVICE_URL=http://localhost:3002
ORDER_SERVICE_URL=http://localhost:3003
UPLOAD_SERVICE_URL=http://localhost:3004
CHAT_SERVICE_URL=http://localhost:4000
FRONTEND_URL=http://localhost:3000
```

**Note:** All services have default values, so you can skip this step if using default ports.

### Step 4: Start All Services

You'll need to run each service in a separate terminal window/tab. Here's the order:

#### Terminal 1: API Gateway
```bash
cd services/api-gateway
npm run start:dev
```
Expected output: `🚀 API Gateway is running on: http://localhost:5000`

#### Terminal 2: User Service
```bash
cd services/user-service
npm run start:dev
```
Expected output: `User Service running on http://localhost:3001`

#### Terminal 3: Food Service
```bash
cd services/food-service
npm run start:dev
```
Expected output: `Food Service is running on: http://localhost:3002`

#### Terminal 4: Order Service
```bash
cd services/order-service
npm run start:dev
```
Expected output: `Order Service is running on: http://localhost:3003`

#### Terminal 5: Upload Service (if needed)
```bash
cd services/upload-service
npm run start:dev
```
Expected output: Service running on port 3004

#### Terminal 6: Chat Service (if needed)
```bash
cd services/chat-service
npm run start:dev
```
Expected output: Service running on port 4000

#### Terminal 7: Frontend
```bash
cd frontend
npm start
```
Expected output: Frontend opens at `http://localhost:3000`

## 🎯 Alternative: Using a Process Manager (Recommended)

For easier management, you can use a process manager like `concurrently` or `pm2`.

### Using concurrently (Simple)

1. Install concurrently globally:
```bash
npm install -g concurrently
```

2. Create a start script in the root `package.json`:
```json
{
  "scripts": {
    "start:all": "concurrently \"npm run start:gateway\" \"npm run start:user\" \"npm run start:food\" \"npm run start:order\" \"npm run start:frontend\"",
    "start:gateway": "cd services/api-gateway && npm run start:dev",
    "start:user": "cd services/user-service && npm run start:dev",
    "start:food": "cd services/food-service && npm run start:dev",
    "start:order": "cd services/order-service && npm run start:dev",
    "start:frontend": "cd frontend && npm start"
  }
}
```

3. Run all services:
```bash
npm run start:all
```

## 📊 Service Ports Summary

| Service | Port | URL |
|---------|------|-----|
| Frontend | 3000 | http://localhost:3000 |
| API Gateway | 5000 | http://localhost:5000 |
| User Service | 3001 | http://localhost:3001 |
| Food Service | 3002 | http://localhost:3002 |
| Order Service | 3003 | http://localhost:3003 |
| Upload Service | 3004 | http://localhost:3004 |
| Chat Service | 4000 | http://localhost:4000 |

## 🔍 Verifying Services Are Running

1. **API Gateway**: Open http://localhost:5000 (should show NestJS default response or error if services aren't connected)

2. **User Service**: Check terminal for "User Service running on http://localhost:3001"

3. **Food Service**: Check terminal for "Food Service is running on: http://localhost:3002"

4. **Order Service**: Check terminal for "Order Service is running on: http://localhost:3003"

5. **Frontend**: Open http://localhost:3000 in your browser

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` or check MongoDB service status
- Verify connection string: Default is `mongodb://localhost:27017/foodmine`
- Check MongoDB logs for errors

### Port Already in Use
- Change the port in the service's `.env` file or `main.ts`
- Or stop the process using that port:
  - Windows: `netstat -ano | findstr :PORT` then `taskkill /PID <PID> /F`
  - macOS/Linux: `lsof -ti:PORT | xargs kill`

### CORS Errors
- Ensure `FRONTEND_URL` environment variable is set correctly in services
- Default is `http://localhost:3000`

### Service Not Starting
- Check if all dependencies are installed: `npm install` in each service directory
- Check Node.js version: `node --version` (should be v18+)
- Check service logs in terminal for specific errors

### Frontend Can't Connect to Backend
- Verify API Gateway is running on port 5000
- Check `frontend/src/axiosConfig.js` - baseURL should be `http://localhost:5000`
- Ensure all backend services are running

## 📝 Additional Commands

### Seed Food Data (Food Service)
```bash
cd services/food-service
npm run seed
```

### Build for Production
```bash
# Build each service
cd services/api-gateway && npm run build
cd ../user-service && npm run build
cd ../food-service && npm run build
cd ../order-service && npm run build

# Build frontend
cd ../../frontend && npm run build
```

### Run Production Builds
```bash
# Each service
npm run start:prod

# Frontend (after build)
# Serve the build folder using a static server like serve
npx serve -s build
```

## 🎉 You're All Set!

Once all services are running, you should be able to:
- Access the frontend at http://localhost:3000
- Register/Login users
- Browse foods
- Create orders
- Use all features of the application

Happy coding! 🚀

