# Foodmine - Microservices Food Ordering Application

A full-stack food ordering application built with microservices architecture using NestJS and React.

## 🏗️ Architecture

This project follows a microservices architecture with the following services:

- **API Gateway** (Port 5000) - Central entry point for all API requests
- **User Service** (Port 3001) - User authentication and management
- **Food Service** (Port 3002) - Food item management
- **Order Service** (Port 3003) - Order management
- **Upload Service** (Port 3004) - File upload handling
- **Chat Service** (Port 4000) - Chatbot service
- **Frontend** (Port 3000) - React client application

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB (v5.0 or higher) - Running locally or MongoDB Atlas connection string

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Install root dependencies (if any)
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

### 2. Environment Variables

Create `.env` files in each service directory (optional, defaults are provided):

**services/user-service/.env**
```env
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/foodmine
ADMIN_EMAILS=admin1@gmail.com
```

**services/food-service/.env**
```env
PORT=3002
MONGODB_URI=mongodb://localhost:27017/foodmine
JWT_SECRET=your-secret-key-change-in-production
```

**services/order-service/.env**
```env
PORT=3003
MONGODB_URI=mongodb://localhost:27017/foodmine
JWT_SECRET=your-secret-key-change-in-production
```

**services/upload-service/.env**
```env
PORT=3004
```

**services/chat-service/.env**
```env
PORT=4000
FOOD_SERVICE_URL=http://localhost:3002
OPENAI_API_KEY=your-openai-api-key (optional)
```

**services/api-gateway/.env**
```env
PORT=5000
USER_SERVICE_URL=http://localhost:3001
FOOD_SERVICE_URL=http://localhost:3002
ORDER_SERVICE_URL=http://localhost:3003
UPLOAD_SERVICE_URL=http://localhost:3004
CHAT_SERVICE_URL=http://localhost:4000
FRONTEND_URL=http://localhost:3000
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Windows (if installed as service, it should start automatically)
mongod

# macOS/Linux
sudo systemctl start mongod
```

### 4. Seed Initial Data

```bash
# Seed admin user
cd services/user-service
npm run seed:admin
cd ../..

# Seed sample foods (optional)
cd services/food-service
npm run seed
cd ../..
```

### 5. Start Services

Open separate terminal windows for each service:

**Terminal 1 - API Gateway:**
```bash
cd services/api-gateway
npm run start:dev
```

**Terminal 2 - User Service:**
```bash
cd services/user-service
npm run start:dev
```

**Terminal 3 - Food Service:**
```bash
cd services/food-service
npm run start:dev
```

**Terminal 4 - Order Service:**
```bash
cd services/order-service
npm run start:dev
```

**Terminal 5 - Upload Service:**
```bash
cd services/upload-service
npm run start:dev
```

**Terminal 6 - Chat Service:**
```bash
cd services/chat-service
npm run start:dev
```

**Terminal 7 - Frontend:**
```bash
cd frontend
npm start
```

### 6. Access the Application

- **Frontend**: http://localhost:3000
- **API Gateway**: http://localhost:5000

## 📚 Documentation

For detailed documentation, see:
- [DOCUMENTATION.md](./DOCUMENTATION.md) - Complete project documentation
- [API_REFERENCE.md](./API_REFERENCE.md) - API endpoint reference
- [RUN_PROJECT.md](./RUN_PROJECT.md) - Detailed run instructions

## 🗄️ Database Collections

The application uses MongoDB with the following collections:

1. **users** - User accounts and authentication
2. **foods** - Food items
3. **orders** - Customer orders

## 🔐 Default Admin Credentials

After running the seed script:
- **Email**: admin1@gmail.com
- **Password**: 12345

## 🛠️ Tech Stack

### Backend
- NestJS (TypeScript)
- MongoDB with Mongoose
- JWT Authentication
- bcrypt for password hashing

### Frontend
- React
- React Router
- Axios
- React Hook Form
- Leaflet Maps
- React Toastify

## 📝 License

This project is private and proprietary.

