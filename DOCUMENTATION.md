# Foodmine - Complete Project Documentation

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Services Documentation](#services-documentation)
6. [API Endpoints](#api-endpoints)
7. [Database Schema](#database-schema)
8. [Frontend Documentation](#frontend-documentation)
9. [Setup & Installation](#setup--installation)
10. [Configuration](#configuration)
11. [Development Guide](#development-guide)
12. [Deployment](#deployment)
13. [Troubleshooting](#troubleshooting)
14. [Contributing](#contributing)

---

## 🎯 Project Overview

**Foodmine** is a full-stack food ordering application built with a microservices architecture. It allows users to browse food items, place orders, track deliveries, and manage their accounts. The system includes admin functionality for managing foods, users, and orders.

### Key Features

- 🍕 **Food Browsing**: Browse food items with filtering by tags, search, and categories
- 🛒 **Shopping Cart**: Add items to cart and manage quantities
- 📦 **Order Management**: Create, track, and manage orders
- 💳 **Payment Integration**: PayPal payment integration
- 👤 **User Authentication**: Registration, login, and profile management
- 🗺️ **Location Services**: Map integration for delivery addresses
- 🤖 **Chatbot**: AI-powered chatbot for customer support
- 👨‍💼 **Admin Dashboard**: Admin panel for managing foods, users, and orders
- 📊 **Order Tracking**: Real-time order status tracking

---

## 🏗️ Architecture

### Microservices Architecture

Foodmine follows a **microservices architecture** pattern with the following services:

```
┌─────────────┐
│   Frontend  │ (React - Port 3000)
│  (React)    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ API Gateway │ (NestJS - Port 5000)
│  (NestJS)   │
└──────┬──────┘
       │
       ├──────────┬──────────┬──────────┬──────────┬──────────┐
       ▼          ▼          ▼          ▼          ▼          ▼
   ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐
   │ User │  │ Food │  │Order │  │Upload│  │ Chat │  │ ...  │
   │Service│ │Service│ │Service│ │Service│ │Service│ │      │
   │ :3001 │  │ :3002 │  │ :3003 │  │ :3004 │  │ :4000 │  │      │
   └───┬───┘  └───┬───┘  └───┬───┘  └───┬───┘  └───┬───┘  └───┬───┘
       │          │          │          │          │          │
       └──────────┴──────────┴──────────┴──────────┴──────────┘
                              │
                              ▼
                        ┌──────────┐
                        │ MongoDB   │
                        │ Database  │
                        └──────────┘
```

### Communication Flow

1. **Frontend** → Makes requests to **API Gateway** (port 5000)
2. **API Gateway** → Routes requests to appropriate microservices
3. **Microservices** → Process requests and interact with **MongoDB**
4. **Response** → Flows back through API Gateway to Frontend

---

## 🛠️ Technology Stack

### Backend Services

- **Framework**: NestJS (Node.js)
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: class-validator, class-transformer
- **HTTP Client**: Axios (for inter-service communication)

### Frontend

- **Framework**: React 18.3.1
- **Routing**: React Router DOM 7.0.2
- **HTTP Client**: Axios 1.7.9
- **Forms**: React Hook Form 7.54.1
- **Maps**: React Leaflet 4.2.1, Leaflet 1.9.4
- **Payment**: PayPal React SDK 8.7.0
- **UI**: Custom CSS Modules
- **Notifications**: React Toastify 10.0.6

### Additional Services

- **Chatbot**: Python (Flask/FastAPI) - Optional
- **File Upload**: NestJS service for handling file uploads

---

## 📁 Project Structure

```
Foodmine-react-js/
├── frontend/                    # React frontend application
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── components/         # Reusable React components
│   │   ├── pages/              # Page components
│   │   ├── services/           # API service functions
│   │   ├── Hooks/              # Custom React hooks
│   │   ├── interceptors/        # Axios interceptors
│   │   ├── constants/          # Constants and patterns
│   │   └── App.js              # Main app component
│   └── package.json
│
├── services/
│   ├── api-gateway/            # API Gateway service
│   │   ├── src/
│   │   │   ├── gateway/        # Gateway controller & service
│   │   │   └── main.ts         # Entry point
│   │   └── package.json
│   │
│   ├── user-service/           # User management service
│   │   ├── src/
│   │   │   ├── user.controller.ts
│   │   │   └── main.ts
│   │   └── package.json
│   │
│   ├── food-service/           # Food management service
│   │   ├── src/
│   │   │   ├── foods/          # Food module
│   │   │   │   ├── schemas/    # MongoDB schemas
│   │   │   │   ├── dto/        # Data Transfer Objects
│   │   │   │   ├── foods.controller.ts
│   │   │   │   └── foods.service.ts
│   │   │   └── main.ts
│   │   └── package.json
│   │
│   ├── order-service/           # Order management service
│   │   ├── src/
│   │   │   ├── orders/         # Order module
│   │   │   │   ├── schemas/    # Order schemas
│   │   │   │   ├── dto/        # DTOs
│   │   │   │   ├── orders.controller.ts
│   │   │   │   └── orders.service.ts
│   │   │   └── main.ts
│   │   └── package.json
│   │
│   ├── upload-service/         # File upload service
│   │   └── src/
│   │
│   └── chat-service/           # Chatbot service
│       └── src/
│
├── chatbot_model/              # Python chatbot (optional)
│   ├── app.py
│   └── chatbot_model.pkl
│
├── package.json                # Root package.json
└── RUN_PROJECT.md              # Quick start guide
```

---

## 🔌 Services Documentation

### 1. API Gateway Service

**Port**: 5000  
**Purpose**: Central entry point for all API requests

#### Responsibilities

- Routes requests to appropriate microservices
- Handles CORS configuration
- Manages authentication headers forwarding
- Provides unified API interface

#### Routes

- `/api/users/*` → User Service
- `/api/foods/*` → Food Service
- `/api/orders/*` → Order Service
- `/api/upload/*` → Upload Service
- `/api/chat/*` → Chat Service

#### Configuration

```typescript
// Environment Variables
PORT=5000
USER_SERVICE_URL=http://localhost:3001
FOOD_SERVICE_URL=http://localhost:3002
ORDER_SERVICE_URL=http://localhost:3003
UPLOAD_SERVICE_URL=http://localhost:3004
CHAT_SERVICE_URL=http://localhost:4000
FRONTEND_URL=http://localhost:3000
```

---

### 2. User Service

**Port**: 3001  
**Purpose**: User authentication and management

#### Features

- User registration
- User login (JWT token generation)
- Profile management
- Admin user management

#### Endpoints

See [API Endpoints](#api-endpoints) section for detailed endpoint documentation.

#### Configuration

```typescript
// Environment Variables
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
```

---

### 3. Food Service

**Port**: 3002  
**Purpose**: Food item management

#### Features

- CRUD operations for food items
- Food search and filtering
- Tag-based filtering
- Admin food management

#### Database Schema

```typescript
Food {
  name: string (required)
  price: number (required)
  tags: string[] (optional)
  origins: string[] (optional)
  cookTime: string (required)
  imageUrl: string (required)
  calories: number (default: 0)
  protein: number (default: 0)
  fat: number (default: 0)
  carbs: number (default: 0)
  stars: number (default: 0)
  favorite: number (default: 0)
  createdAt: Date (auto)
  updatedAt: Date (auto)
}
```

#### Configuration

```typescript
// Environment Variables
PORT=3002
MONGODB_URI=mongodb://localhost:27017/foodmine
FRONTEND_URL=http://localhost:3000
```

---

### 4. Order Service

**Port**: 3003  
**Purpose**: Order management and tracking

#### Features

- Order creation
- Order tracking
- Order status management
- Payment processing integration
- Order history

#### Database Schema

```typescript
Order {
  user: string (required) // User ID
  name: string (required) // Customer name
  address: string (required) // Delivery address
  addressLatLng: LatLng (required) // Coordinates
  totalPrice: number (required)
  items: OrderItem[] (required)
  status: OrderStatus (default: NEW)
  paymentId?: string (optional)
  paidAt?: Date (optional)
  createdAt: Date (auto)
  updatedAt: Date (auto)
}

OrderItem {
  food: Food (required) // Food reference
  price: number (required)
  quantity: number (required)
}

OrderStatus {
  NEW = 'NEW'
  PAYED = 'PAYED'
  SHIPPED = 'SHIPPED'
  CANCELED = 'CANCELED'
  REFUNDED = 'REFUNDED'
}
```

#### Configuration

```typescript
// Environment Variables
PORT=3003
MONGODB_URI=mongodb://localhost:27017/foodmine
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-secret-key
```

---

### 5. Upload Service

**Port**: 3004  
**Purpose**: File upload handling

#### Features

- Image upload
- File validation
- File storage management

---

### 6. Chat Service

**Port**: 4000  
**Purpose**: Chatbot functionality

#### Features

- AI-powered chatbot
- Customer support automation
- Message handling

---

## 📡 API Endpoints

### Base URL

All API requests go through the API Gateway: `http://localhost:5000`

### Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

---

### User Service Endpoints

#### Authentication

**POST** `/api/users/register`
- Register a new user
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "name": "John Doe",
    "password": "password123"
  }
  ```
- **Response**: `{ token, id, email, name, isAdmin }`

**POST** `/api/users/login`
- Login user
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response**: `{ token, id, email, name, isAdmin }`

#### Profile Management

**PUT** `/api/users/updateProfile`
- Update user profile
- **Headers**: `Authorization: Bearer <token>`
- **Body**: User profile data

**PUT** `/api/users/changePassword`
- Change user password
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{ currentPassword, newPassword }`

#### Admin Endpoints

**GET** `/api/users/getAll?searchTerm=`
- Get all users (Admin only)
- **Query Params**: `searchTerm` (optional)

**GET** `/api/users/getById/:userId`
- Get user by ID (Admin only)

**PUT** `/api/users/toggleBlock/:userId`
- Toggle user block status (Admin only)

**PUT** `/api/users/update`
- Update user (Admin only)

**DELETE** `/api/users/delete/:userId`
- Delete user (Admin only)

---

### Food Service Endpoints

**GET** `/api/foods`
- Get all foods
- **Query Params**: 
  - `searchTerm` (optional): Search by name
  - `tag` (optional): Filter by tag

**GET** `/api/foods/:id`
- Get food by ID

**GET** `/api/foods/tag/:tag`
- Get foods by tag

**POST** `/api/foods`
- Create food (Admin only)
- **Headers**: `Authorization: Bearer <token>`
- **Body**: Food object

**PUT** `/api/foods/:id`
- Update food (Admin only)
- **Headers**: `Authorization: Bearer <token>`
- **Body**: Food object

**DELETE** `/api/foods/:id`
- Delete food (Admin only)
- **Headers**: `Authorization: Bearer <token>`

---

### Order Service Endpoints

**POST** `/api/orders/create`
- Create a new order
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "name": "John Doe",
    "address": "123 Main St",
    "addressLatLng": { "lat": 40.7128, "lng": -74.0060 },
    "items": [
      {
        "food": "foodId",
        "price": 10.99,
        "quantity": 2
      }
    ],
    "totalPrice": 21.98
  }
  ```

**GET** `/api/orders/newOrderForCurrentUser`
- Get new order for current user
- **Headers**: `Authorization: Bearer <token>`

**PUT** `/api/orders/pay`
- Process payment for order
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{ paymentId: "paypal_payment_id" }`

**GET** `/api/orders/track/:orderId`
- Track order by ID
- **Headers**: `Authorization: Bearer <token>`

**GET** `/api/orders/:status?`
- Get orders by status (or all orders if no status)
- **Headers**: `Authorization: Bearer <token>`
- **Query Params**: `status` (optional): NEW, PAYED, SHIPPED, CANCELED, REFUNDED

**GET** `/api/orders/allstatus`
- Get all order statuses
- **Headers**: `Authorization: Bearer <token>`

---

### Upload Service Endpoints

**POST** `/api/upload`
- Upload file/image
- **Headers**: `Authorization: Bearer <token>`
- **Body**: FormData with file

---

### Chat Service Endpoints

**POST** `/api/chat`
- Send message to chatbot
- **Body**: `{ message: "Hello" }`
- **Response**: `{ response: "Bot response" }`

---

## 🗄️ Database Schema

### MongoDB Collections

#### Foods Collection

```javascript
{
  _id: ObjectId,
  name: String,
  price: Number,
  tags: [String],
  origins: [String],
  cookTime: String,
  imageUrl: String,
  calories: Number,
  protein: Number,
  fat: Number,
  carbs: Number,
  stars: Number,
  favorite: Number,
  createdAt: Date,
  updatedAt: Date
}
```

#### Orders Collection

```javascript
{
  _id: ObjectId,
  user: String, // User ID
  name: String,
  address: String,
  addressLatLng: {
    lat: Number,
    lng: Number
  },
  totalPrice: Number,
  items: [{
    food: ObjectId, // Food reference
    price: Number,
    quantity: Number
  }],
  status: String, // NEW, PAYED, SHIPPED, CANCELED, REFUNDED
  paymentId: String,
  paidAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🎨 Frontend Documentation

### Project Structure

```
frontend/src/
├── components/          # Reusable components
│   ├── Header/
│   ├── Button/
│   ├── Input/
│   ├── Loading/
│   ├── Map/
│   ├── NotFound/
│   └── ...
├── pages/              # Page components
│   ├── Home/
│   ├── Food/
│   ├── Cart/
│   ├── Checkout/
│   ├── Orders/
│   ├── Profile/
│   └── ...
├── services/           # API service functions
│   ├── foodService.js
│   ├── orderService.js
│   ├── userService.js
│   └── uploadService.js
├── Hooks/              # Custom hooks
│   ├── useAuth.js
│   ├── useCart.js
│   └── useLoading.js
├── interceptors/       # Axios interceptors
│   ├── authInterceptor.js
│   └── loadingInterceptor.js
└── App.js              # Main app component
```

### Key Components

#### Authentication

- **AuthRoute**: Protected route wrapper for authenticated users
- **AdminRoute**: Protected route wrapper for admin users
- **useAuth**: Custom hook for authentication state

#### Services

All API calls are abstracted in service files:

- `userService.js`: User authentication and management
- `foodService.js`: Food-related API calls
- `orderService.js`: Order-related API calls
- `uploadService.js`: File upload functionality

#### Routing

Routes are defined in `AppRoutes.js`:

- `/` - Home page
- `/food/:id` - Food detail page
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/payment` - Payment page
- `/orders/:filter?` - Orders list
- `/track/:orderId` - Order tracking
- `/profile` - User profile
- `/admin/*` - Admin routes

### State Management

- **Local State**: React hooks (useState, useReducer)
- **Context**: For global state (auth, cart)
- **Custom Hooks**: useAuth, useCart, useLoading

---

## 🚀 Setup & Installation

### Prerequisites

- **Node.js** v18 or higher
- **npm** or **yarn**
- **MongoDB** v5.0 or higher (local or Atlas)
- **Python 3** (optional, for chatbot)

### Step 1: Clone Repository

```bash
git clone <repository-url>
cd Foodmine-react-js
```

### Step 2: Install Dependencies

#### Option A: Install All at Once

```bash
npm run install:all
```

#### Option B: Install Individually

```bash
# Root dependencies
npm install

# API Gateway
cd services/api-gateway && npm install && cd ../..

# User Service
cd services/user-service && npm install && cd ../..

# Food Service
cd services/food-service && npm install && cd ../..

# Order Service
cd services/order-service && npm install && cd ../..

# Upload Service
cd services/upload-service && npm install && cd ../..

# Chat Service
cd services/chat-service && npm install && cd ../..

# Frontend
cd frontend && npm install && cd ../..
```

### Step 3: Start MongoDB

**Local MongoDB:**
```bash
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod
# or
mongod
```

**MongoDB Atlas:**
- Use your connection string in environment variables

### Step 4: Configure Environment Variables

Create `.env` files in each service directory (optional - defaults are provided):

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

**services/user-service/.env**
```env
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
```

**services/food-service/.env**
```env
PORT=3002
MONGODB_URI=mongodb://localhost:27017/foodmine
FRONTEND_URL=http://localhost:3000
```

**services/order-service/.env**
```env
PORT=3003
MONGODB_URI=mongodb://localhost:27017/foodmine
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-secret-key-change-in-production
```

### Step 5: Start Services

#### Manual Start (Recommended for Development)

Open separate terminal windows:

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

#### Using Concurrently (Alternative)

```bash
# Install concurrently globally
npm install -g concurrently

# Run all services
npm run start:all
```

### Step 6: Verify Installation

1. **API Gateway**: http://localhost:5000
2. **Frontend**: http://localhost:3000
3. Check terminal outputs for service status

---

## ⚙️ Configuration

### Service Ports

| Service | Port | URL |
|---------|------|-----|
| Frontend | 3000 | http://localhost:3000 |
| API Gateway | 5000 | http://localhost:5000 |
| User Service | 3001 | http://localhost:3001 |
| Food Service | 3002 | http://localhost:3002 |
| Order Service | 3003 | http://localhost:3003 |
| Upload Service | 3004 | http://localhost:3004 |
| Chat Service | 4000 | http://localhost:4000 |

### MongoDB Configuration

**Default Connection**: `mongodb://localhost:27017/foodmine`

**MongoDB Atlas**:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/foodmine
```

### JWT Configuration

**Important**: Change the JWT secret in production!

```env
JWT_SECRET=your-very-secure-secret-key-minimum-32-characters
```

### CORS Configuration

All services are configured to accept requests from:
- Development: `http://localhost:3000`
- Production: Set via `FRONTEND_URL` environment variable

---

## 💻 Development Guide

### Code Structure

#### Backend Services (NestJS)

```
service-name/
├── src/
│   ├── main.ts              # Entry point
│   ├── app.module.ts        # Root module
│   ├── [feature]/
│   │   ├── [feature].controller.ts
│   │   ├── [feature].service.ts
│   │   ├── [feature].module.ts
│   │   ├── schemas/         # MongoDB schemas
│   │   └── dto/             # Data Transfer Objects
│   ├── common/              # Shared code
│   │   ├── guards/          # Auth guards
│   │   ├── decorators/      # Custom decorators
│   │   └── interceptors/    # Interceptors
│   └── config/              # Configuration
```

#### Frontend (React)

```
frontend/src/
├── components/              # Reusable components
├── pages/                   # Page components
├── services/                # API services
├── Hooks/                   # Custom hooks
├── interceptors/           # Axios interceptors
└── constants/              # Constants
```

### Adding a New Feature

#### Backend

1. Create feature module:
   ```bash
   cd services/[service-name]
   nest generate module [feature]
   nest generate controller [feature]
   nest generate service [feature]
   ```

2. Define schema (if needed):
   ```typescript
   // schemas/[feature].schema.ts
   @Schema()
   export class Feature {
     // Define fields
   }
   ```

3. Create DTOs:
   ```typescript
   // dto/create-[feature].dto.ts
   export class CreateFeatureDto {
     // Define validation
   }
   ```

4. Implement controller and service
5. Register in module

#### Frontend

1. Create page component (if needed)
2. Add service function in `services/[feature]Service.js`
3. Add route in `AppRoutes.js`
4. Create components as needed

### Testing

#### Backend

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

#### Frontend

```bash
cd frontend
npm test
```

### Code Style

- **Backend**: TypeScript with NestJS conventions
- **Frontend**: JavaScript/React with functional components
- **Linting**: ESLint configured
- **Formatting**: Prettier (if configured)

---

## 🚢 Deployment

### Production Build

#### Backend Services

```bash
# Build each service
cd services/api-gateway && npm run build
cd ../user-service && npm run build
cd ../food-service && npm run build
cd ../order-service && npm run build
cd ../upload-service && npm run build
cd ../chat-service && npm run build
```

#### Frontend

```bash
cd frontend
npm run build
```

### Environment Variables for Production

Set production environment variables:

```env
# Production URLs
FRONTEND_URL=https://yourdomain.com
MONGODB_URI=mongodb+srv://...
JWT_SECRET=production-secret-key

# Service URLs (if deployed separately)
USER_SERVICE_URL=https://user-service.yourdomain.com
FOOD_SERVICE_URL=https://food-service.yourdomain.com
ORDER_SERVICE_URL=https://order-service.yourdomain.com
```

### Deployment Options

#### Option 1: Docker

Create `Dockerfile` for each service:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
CMD ["node", "dist/main.js"]
```

#### Option 2: PM2

```bash
# Install PM2
npm install -g pm2

# Start services
pm2 start dist/main.js --name api-gateway
pm2 start dist/main.js --name user-service
# ... etc

# Save PM2 configuration
pm2 save
pm2 startup
```

#### Option 3: Cloud Platforms

- **Heroku**: Deploy each service separately
- **AWS**: Use ECS, Lambda, or EC2
- **Google Cloud**: Cloud Run or GKE
- **Azure**: App Service or AKS

### Frontend Deployment

Serve the `build` folder:

```bash
# Using serve
npx serve -s build

# Using nginx
# Configure nginx to serve build folder
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error

**Problem**: Services can't connect to MongoDB

**Solutions**:
- Verify MongoDB is running: `mongod` or check service status
- Check connection string in environment variables
- Verify network connectivity
- Check MongoDB logs

#### 2. Port Already in Use

**Problem**: `Error: listen EADDRINUSE: address already in use`

**Solutions**:
```bash
# Windows
netstat -ano | findstr :PORT
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:PORT | xargs kill
```

Or change port in `.env` file

#### 3. CORS Errors

**Problem**: Frontend can't make requests to backend

**Solutions**:
- Verify `FRONTEND_URL` is set correctly in services
- Check CORS configuration in `main.ts`
- Ensure API Gateway is running

#### 4. JWT Authentication Fails

**Problem**: "Unauthorized" or "Invalid token" errors

**Solutions**:
- Verify `JWT_SECRET` is the same across all services
- Check token expiration
- Verify token is being sent in Authorization header
- Check token format: `Bearer <token>`

#### 5. Service Not Found (404)

**Problem**: API Gateway returns 404

**Solutions**:
- Verify target service is running
- Check service URL in gateway configuration
- Verify route path matches service routes
- Check service logs for errors

#### 6. Frontend Can't Connect

**Problem**: Frontend shows network errors

**Solutions**:
- Verify API Gateway is running on port 5000
- Check `axiosConfig.js` baseURL
- Verify all backend services are running
- Check browser console for specific errors

#### 7. Order Tracking 404 Error

**Problem**: `/api/orders/track/:id` returns 404

**Solutions**:
- Verify order ID format (MongoDB ObjectId)
- Check user has permission to view order
- Verify JWT token is valid
- Check order service logs

### Debugging Tips

1. **Enable Logging**: Check service console outputs
2. **Network Tab**: Use browser DevTools to inspect requests
3. **Service Health**: Test services individually
4. **Database**: Verify data exists in MongoDB
5. **Environment Variables**: Double-check all `.env` files

### Getting Help

1. Check service logs in terminal
2. Review error messages in browser console
3. Verify all prerequisites are installed
4. Check MongoDB connection
5. Review this documentation

---

## 📝 Contributing

### Development Workflow

1. Create a feature branch
2. Make changes
3. Test thoroughly
4. Commit with descriptive messages
5. Push and create pull request

### Code Standards

- Follow existing code style
- Write clear commit messages
- Add comments for complex logic
- Update documentation for new features
- Write tests for new functionality

---

## 📚 Additional Resources

### Documentation Files

- `RUN_PROJECT.md` - Quick start guide
- `DOCUMENTATION.md` - This file (complete documentation)

### External Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)

---

## 📄 License

[Add your license information here]

---

## 👥 Authors

[Add author information here]

---

## 🙏 Acknowledgments

[Add acknowledgments here]

---

**Last Updated**: [Current Date]  
**Version**: 1.0.0

---

For questions or issues, please refer to the troubleshooting section or create an issue in the repository.

