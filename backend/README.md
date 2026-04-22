# E-commerce Backend API

A Node.js/Express backend for the e-commerce application with MongoDB database.

## Features

- User Authentication (Register/Login with JWT)
- Product Management (CRUD operations)
- Shopping Cart & Orders
- User Profiles
- Product Reviews & Ratings
- Order Status Tracking
- Admin Dashboard Support
- Inventory Management

## Tech Stack

- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create a `.env` file:** (Copy from `.env.example`)
   ```bash
   cp .env.example .env
   ```

3. **Configure your environment variables** in `.env`:
   - `MONGODB_URI` - MongoDB connection string
   - `JWT_SECRET` - Secret key for JWT tokens
   - `PORT` - Server port (default: 5000)

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Server will run on `http://localhost:5000`

## Seeding Initial Data

To populate the database with sample products:

```bash
node seeds/seedProducts.js
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Products
- `GET /api/products` - Get all products (supports filtering, search, pagination)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)
- `POST /api/products/:id/reviews` - Add review to product

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/change-password` - Change password
- `GET /api/users` - Get all users (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user` - Get user's orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id` - Update order status (admin only)
- `DELETE /api/orders/:id` - Cancel order
- `GET /api/orders` - Get all orders (admin only)

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Database Models

### User
- name, email, password
- address (street, city, state, postalCode, country)
- phone, profileImage
- role (user/admin)

### Product
- name, description, price, category
- image, rating, reviews
- featured flag, stock quantity

### Order
- userId, items (array of order items)
- shippingAddress
- paymentMethod, paymentStatus
- orderStatus, totalPrice
- tax, shippingCost, discountAmount

## Error Handling

All errors return a consistent JSON format:
```json
{
  "success": false,
  "message": "Error description"
}
```

## CORS Configuration

By default, CORS is enabled for `http://localhost:5173` (React dev server). Modify in `server.js` if needed.

## Notes

- Passwords are hashed using bcryptjs before storage
- JWT tokens expire after 7 days by default
- Prices are stored in paise (smallest currency unit)
- Stock is automatically updated when orders are placed/cancelled

## Development

For development, make sure MongoDB is running locally or provide a valid MongoDB Atlas connection string.

## License

ISC
