# MongoDB Atlas Quick Setup

## Step 1: Create Free MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Sign Up For Free"
3. Create account with email/password
4. Verify email

## Step 2: Create a Free Cluster
1. Login to Atlas dashboard
2. Click "Create Deployment"
3. Select "Free" tier
4. Choose any region (e.g., US East)
5. Click "Create Cluster" (takes 1-2 minutes)

## Step 3: Get Connection String
1. Go to "Database" → "Clusters"
2. Click "Connect" button on your cluster
3. Choose "Node.js" driver
4. Copy the connection string

It will look like:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
```

## Step 4: Update Backend .env File
Replace the MONGODB_URI in `.env`:

```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
```

## Step 5: Whitelist Your IP
1. In Atlas, go to "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Confirm

## Step 6: Restart Backend
Stop the current server (Ctrl+C) and restart:
```
npm run dev
```

You should see: "MongoDB connected"
