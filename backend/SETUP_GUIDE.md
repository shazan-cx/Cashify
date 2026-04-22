# Backend Setup & Integration Guide

## Quick Start

### 1. Setup MongoDB
You have two options:

**Option A: Local MongoDB**
- Download and install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
- Ensure MongoDB service is running

**Option B: MongoDB Atlas (Cloud)**
- Create account at [mongodb.com/cloud](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get your connection string (mongodb+srv://...)

### 2. Configure Environment
```bash
cd backend
cp .env.example .env
```

Edit `.env` and set:
```
MONGODB_URI=mongodb://localhost:27017/ecommerce
# OR
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
JWT_SECRET=your_super_secret_key_12345
```

### 3. Install & Start Backend
```bash
cd backend
npm install
npm run dev
```

Backend will run on `http://localhost:5000`

### 4. Seed Initial Products
In a new terminal:
```bash
cd backend
node seeds/seedProducts.js
```

### 5. Frontend Configuration (React)

Update your frontend API base URL. Modify `src/main.jsx` or create an API config file:

```javascript
// src/utils/api.js
export const API_BASE_URL = 'http://localhost:5000/api';

// Usage in components
const response = await fetch(`${API_BASE_URL}/products`);
```

Or use environment variables in `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

Then update your fetch calls:
```javascript
const API_URL = import.meta.env.VITE_API_URL;
```

### 6. Connect Frontend to Backend

Update your CartContext and API calls:

```javascript
// src/context/CartContext.jsx
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const createOrder = async (orderData) => {
  const response = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(orderData)
  });
  return response.json();
};
```

## Frontend Integration Guide

### Authentication Flow

```javascript
// Login
const loginResponse = await fetch(`${API_URL}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});

const { token, user } = await loginResponse.json();
localStorage.setItem('token', token);

// Use token in subsequent requests
const headers = {
  'Authorization': `Bearer ${token}`
};
```

### Fetch Products

```javascript
// Get all products
const response = await fetch(`${API_URL}/products?category=Audio&page=1&limit=12`);

// Get featured products
const featuredResponse = await fetch(`${API_URL}/products/featured`);

// Get single product
const productResponse = await fetch(`${API_URL}/products/${productId}`);
```

### Place Order

```javascript
const orderData = {
  items: cartItems.map(item => ({
    productId: item.id,
    quantity: item.quantity
  })),
  shippingAddress: {
    fullName: 'John Doe',
    street: '123 Main St',
    city: 'New York',
    state: 'NY',
    postalCode: '10001',
    country: 'USA'
  },
  paymentMethod: 'credit_card'
};

const response = await fetch(`${API_URL}/orders`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify(orderData)
});
```

## Running Both Frontend & Backend

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Frontend: `http://localhost:5173`
Backend: `http://localhost:5000`

## API Testing

Use Postman or similar tool to test endpoints:

```
POST http://localhost:5000/api/auth/register
GET http://localhost:5000/api/products
POST http://localhost:5000/api/orders
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- If using Atlas, whitelist your IP

### CORS Error
- Backend CORS is set to `http://localhost:5173`
- Change in `backend/server.js` line ~18 if using different port

### Token Errors
- Make sure token is sent in `Authorization: Bearer <token>` header
- Tokens expire after 7 days by default

## Next Steps

1. Update frontend API calls to use backend endpoints
2. Implement login/register pages with token storage
3. Update product fetching to use live backend data
4. Implement checkout flow with backend validation
5. Deploy backend to cloud (Heroku, Railway, Render, etc.)

## Production Deployment

### Backend Deployment Steps
1. Create account on [Render](https://render.com) or [Railway](https://railway.app)
2. Push code to GitHub
3. Connect repository and deploy
4. Set environment variables in deployment platform
5. Update frontend API URL to production backend URL

### Environment Variables (Production)
```
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=very_strong_secret_key_for_production
PORT=5000
CORS_ORIGIN=https://your-frontend-domain.com
```

## Support

For API documentation details, see [backend/README.md](./README.md)
