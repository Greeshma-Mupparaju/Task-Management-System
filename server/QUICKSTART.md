# API Task Management System - Quick Start Guide

## Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

## Installation & Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/task-manager
JWT_SECRET=your-super-secret-key
```

### Step 3: Start MongoDB
```bash
# Option 1: Local MongoDB
mongod

# Option 2: MongoDB Atlas (update MONGO_URI in .env)
```

### Step 4: Run the Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The API will be running at `http://localhost:5000`

## Quick Test

### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

### 2. Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Save the token from the response!**

### 4. Create a Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Learn Express.js",
    "description": "Master the Express framework",
    "priority": "high",
    "dueDate": "2026-12-31"
  }'
```

### 5. Get All Tasks
```bash
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Using with Postman

1. Import `API_POSTMAN_COLLECTION.json` into Postman
2. Set the `token` and `taskId` variables in Postman
3. Use the pre-configured requests

## Using with Docker

### Build and Run
```bash
docker-compose up -d
```

### Stop
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs -f api
```

## Project Structure
```
api-task-management-system/
├── middleware/       # Express middleware
├── models/          # MongoDB schemas
├── routes/          # API endpoints
├── utils/           # Utility functions
├── server.js        # Main server file
├── package.json     # Dependencies
├── .env             # Environment config
└── README.md        # Full documentation
```

## Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGO_URI in `.env`

### Port Already in Use
- Change PORT in `.env` or stop the existing process

### Token Invalid
- Ensure `Authorization: Bearer <token>` header is set
- Token must be from the same user

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ /* validation errors */ ]
}
```

## Next Steps

1. ✅ Start the server
2. ✅ Test the health endpoint
3. ✅ Create a user account
4. ✅ Get a JWT token
5. ✅ Create and manage tasks
6. ✅ Explore the analytics endpoint

For detailed API documentation, see `README.md`.
