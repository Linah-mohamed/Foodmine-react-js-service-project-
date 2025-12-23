# Foodmine API Reference

## Base URL

All API requests should be made to:
```
http://localhost:5000 (Development)
https://yourdomain.com (Production)
```

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

---

## User Service API

### Authentication Endpoints

#### Register User
```http
POST /api/users/register
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "id": "user@example.com",
  "email": "user@example.com",
  "name": "John Doe",
  "isAdmin": false
}
```

#### Login User
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "id": "user@example.com",
  "email": "user@example.com",
  "name": "John Doe",
  "isAdmin": false
}
```

### Profile Endpoints

#### Update Profile
```http
PUT /api/users/updateProfile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Smith",
  "email": "newemail@example.com"
}
```

#### Change Password
```http
PUT /api/users/changePassword
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

### Admin Endpoints

#### Get All Users
```http
GET /api/users/getAll?searchTerm=john
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "message": "getAll ok",
  "searchTerm": "john"
}
```

#### Get User By ID
```http
GET /api/users/getById/:userId
Authorization: Bearer <admin-token>
```

#### Toggle User Block Status
```http
PUT /api/users/toggleBlock/:userId
Authorization: Bearer <admin-token>
```

#### Update User (Admin)
```http
PUT /api/users/update
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "userId": "user@example.com",
  "name": "Updated Name",
  "isAdmin": false
}
```

#### Delete User
```http
DELETE /api/users/delete/:userId
Authorization: Bearer <admin-token>
```

---

## Food Service API

### Public Endpoints

#### Get All Foods
```http
GET /api/foods?searchTerm=pizza&tag=fastfood
```

**Query Parameters:**
- `searchTerm` (optional): Search foods by name
- `tag` (optional): Filter by tag

**Response:**
```json
[
  {
    "id": "507f1f77bcf86cd799439011",
    "name": "Pizza",
    "price": 12.99,
    "tags": ["fastfood", "italian"],
    "origins": ["Italy"],
    "cookTime": "20-30",
    "imageUrl": "/images/pizza.jpg",
    "calories": 300,
    "protein": 15,
    "fat": 10,
    "carbs": 40,
    "stars": 4.5,
    "favorite": 100
  }
]
```

#### Get Food By ID
```http
GET /api/foods/:id
```

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "name": "Pizza",
  "price": 12.99,
  ...
}
```

#### Get Foods By Tag
```http
GET /api/foods/tag/:tag
```

**Example:**
```http
GET /api/foods/tag/fastfood
```

### Admin Endpoints

#### Create Food
```http
POST /api/foods
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "New Pizza",
  "price": 15.99,
  "tags": ["fastfood", "italian"],
  "origins": ["Italy"],
  "cookTime": "20-30",
  "imageUrl": "/images/new-pizza.jpg",
  "calories": 350,
  "protein": 18,
  "fat": 12,
  "carbs": 45,
  "stars": 0,
  "favorite": 0
}
```

#### Update Food
```http
PUT /api/foods/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Updated Pizza",
  "price": 16.99,
  ...
}
```

#### Delete Food
```http
DELETE /api/foods/:id
Authorization: Bearer <admin-token>
```

---

## Order Service API

### Order Management

#### Create Order
```http
POST /api/orders/create
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe",
  "address": "123 Main St, City, State 12345",
  "addressLatLng": {
    "lat": 40.7128,
    "lng": -74.0060
  },
  "items": [
    {
      "food": "507f1f77bcf86cd799439011",
      "price": 12.99,
      "quantity": 2
    }
  ],
  "totalPrice": 25.98
}
```

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439012",
  "user": "user@example.com",
  "name": "John Doe",
  "address": "123 Main St",
  "status": "NEW",
  "totalPrice": 25.98,
  "items": [...],
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### Get New Order for Current User
```http
GET /api/orders/newOrderForCurrentUser
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439012",
  "status": "NEW",
  ...
}
```

Or `null` if no new order exists.

#### Pay Order
```http
PUT /api/orders/pay
Authorization: Bearer <token>
Content-Type: application/json

{
  "paymentId": "PAYPAL_PAYMENT_ID_12345"
}
```

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439012",
  "status": "PAYED",
  "paymentId": "PAYPAL_PAYMENT_ID_12345",
  "paidAt": "2024-01-01T00:00:00.000Z",
  ...
}
```

#### Track Order
```http
GET /api/orders/track/:orderId
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439012",
  "user": "user@example.com",
  "name": "John Doe",
  "address": "123 Main St",
  "addressLatLng": {
    "lat": 40.7128,
    "lng": -74.0060
  },
  "status": "PAYED",
  "totalPrice": 25.98,
  "items": [...],
  "paymentId": "PAYPAL_PAYMENT_ID_12345",
  "paidAt": "2024-01-01T00:00:00.000Z",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Get Orders
```http
GET /api/orders/:status?
Authorization: Bearer <token>
```

**Examples:**
- Get all orders: `GET /api/orders`
- Get orders by status: `GET /api/orders/PAYED`

**Valid Status Values:**
- `NEW`
- `PAYED`
- `SHIPPED`
- `CANCELED`
- `REFUNDED`

**Response:**
```json
[
  {
    "id": "507f1f77bcf86cd799439012",
    "status": "PAYED",
    "totalPrice": 25.98,
    ...
  }
]
```

#### Get All Order Statuses
```http
GET /api/orders/allstatus
Authorization: Bearer <token>
```

**Response:**
```json
["NEW", "PAYED", "SHIPPED", "CANCELED", "REFUNDED"]
```

---

## Upload Service API

### File Upload

#### Upload File
```http
POST /api/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <file>
```

**Response:**
```json
{
  "url": "https://yourdomain.com/uploads/filename.jpg",
  "filename": "filename.jpg"
}
```

---

## Chat Service API

### Chatbot

#### Send Message
```http
POST /api/chat
Content-Type: application/json

{
  "message": "Hello, I need help with my order"
}
```

**Response:**
```json
{
  "response": "Hello! I'd be happy to help you with your order. What would you like to know?"
}
```

---

## Error Responses

### Standard Error Format

```json
{
  "message": "Error description",
  "statusCode": 400,
  "error": "Bad Request"
}
```

### Common HTTP Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Authentication required or invalid token
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error
- `502 Bad Gateway` - Service unavailable

### Example Error Responses

#### 401 Unauthorized
```json
{
  "message": "Unauthorized",
  "statusCode": 401
}
```

#### 404 Not Found
```json
{
  "message": "Order not found. Use /api/orders/track/:orderId to track an order.",
  "statusCode": 404
}
```

#### 403 Forbidden
```json
{
  "message": "You are not authorized to view this order",
  "statusCode": 403
}
```

---

## Rate Limiting

Currently, there are no rate limits implemented. Consider implementing rate limiting in production.

---

## Pagination

Most list endpoints do not currently support pagination. Consider adding pagination for production use.

---

## Webhooks

Webhooks are not currently implemented. Consider adding webhook support for:
- Order status changes
- Payment confirmations
- User registration events

---

## SDK Examples

### JavaScript/TypeScript (Axios)

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Login
const login = async (email, password) => {
  const response = await api.post('/api/users/login', { email, password });
  return response.data;
};

// Get foods
const getFoods = async (searchTerm, tag) => {
  const response = await api.get('/api/foods', {
    params: { searchTerm, tag },
  });
  return response.data;
};

// Create order
const createOrder = async (orderData) => {
  const response = await api.post('/api/orders/create', orderData);
  return response.data;
};
```

### cURL Examples

#### Register User
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "name": "John Doe",
    "password": "password123"
  }'
```

#### Get Foods
```bash
curl http://localhost:5000/api/foods?searchTerm=pizza
```

#### Create Order (with token)
```bash
curl -X POST http://localhost:5000/api/orders/create \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "address": "123 Main St",
    "addressLatLng": {"lat": 40.7128, "lng": -74.0060},
    "items": [{"food": "foodId", "price": 10.99, "quantity": 2}],
    "totalPrice": 21.98
  }'
```

---

## Changelog

### Version 1.0.0
- Initial API release
- User authentication
- Food management
- Order management
- File upload
- Chatbot integration

---

**Last Updated**: [Current Date]  
**API Version**: 1.0.0

