#!/bin/bash
# Quick setup script for MongoDB Atlas

echo "================================"
echo "MongoDB Atlas Connection Setup"
echo "================================"
echo ""
echo "1. Go to: https://www.mongodb.com/cloud/atlas"
echo "2. Create a free account"
echo "3. Create a free cluster"
echo "4. Get your connection string (Node.js driver)"
echo ""
echo "5. Paste your connection string here:"
read -p "MongoDB URI: " MONGO_URI

# Update .env file
cat > .env << EOF
PORT=5000
NODE_ENV=development
MONGODB_URI=$MONGO_URI
JWT_SECRET=ecommerce_secret_key_change_in_production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
EOF

echo ""
echo "✅ .env file updated!"
echo ""
echo "Starting backend server..."
npm run dev
