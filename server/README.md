# API Task Management System

A comprehensive RESTful API for managing tasks with user authentication, built with Express.js, MongoDB, and JWT.

## Features

- 🔐 **User Authentication** - Register and login with JWT tokens
- 📝 **Task Management** - Create, read, update, and delete tasks
- 📊 **Task Analytics** - Get statistics about tasks (total, completed, in-progress, etc.)
- 🔒 **Secure** - Password hashing with bcryptjs and JWT-based authentication
- 📱 **RESTful API** - Clean and intuitive API endpoints
- 🗄️ **MongoDB** - Persistent data storage with Mongoose ODM

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Environment:** dotenv

## Prerequisites

- Node.js (v14+)
- MongoDB (running locally or remote connection)
- npm or yarn

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd api-task-management-system
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in .env:**
   ```
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://127.0.0.1:27017/task-manager
   JWT_SECRET=your-super-secret-key
   ```

5. **Start MongoDB:**
   ```bash
   # Linux/Mac
   mongod
   
   # Windows (if installed)
   mongod.exe
   ```

6. **Run the server:**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

The API will be running at `http://localhost:5000`

## API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
  ```

#### Login User
- **POST** `/api/auth/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:** Same as register endpoint

### Tasks

All task endpoints require the `Authorization` header with Bearer token.

#### Get All Tasks
- **GET** `/api/tasks`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  [
    {
      "_id": "507f1f77bcf86cd799439011",
      "user": "507f1f77bcf86cd799439012",
      "title": "Complete project",
      "description": "Finish the API project",
      "status": "in-progress",
      "priority": "high",
      "dueDate": "2026-12-31",
      "createdAt": "2026-08-19T10:00:00Z",
      "updatedAt": "2026-08-19T10:00:00Z"
    }
  ]
  ```

#### Create Task
- **POST** `/api/tasks`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "title": "Complete project",
    "description": "Finish the API project",
    "status": "todo",
    "priority": "high",
    "dueDate": "2026-12-31"
  }
  ```
- **Response:** Task object (as above)

#### Get Task by ID
- **GET** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Response:** Task object

#### Update Task
- **PUT** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Body:** (any fields to update)
  ```json
  {
    "status": "completed",
    "priority": "medium"
  }
  ```
- **Response:** Updated task object

#### Delete Task
- **DELETE** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "message": "Task deleted successfully"
  }
  ```

#### Get Task Analytics
- **GET** `/api/tasks/analytics`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "total": 10,
    "completed": 5,
    "inProgress": 3,
    "todo": 2,
    "highPriority": 4
  }
  ```

### Health Check
- **GET** `/api/health`
- **Response:**
  ```json
  {
    "status": "ok",
    "message": "Task manager API is running"
  }
  ```

## Project Structure

```
api-task-management-system/
├── middleware/
│   ├── auth.js              # JWT authentication middleware
│   └── errorHandler.js      # Global error handler
├── models/
│   ├── User.js              # User schema and model
│   └── Task.js              # Task schema and model
├── routes/
│   ├── auth.js              # Authentication routes
│   └── tasks.js             # Task CRUD routes
├── utils/
│   └── validation.js        # Input validation utilities
├── .env                     # Environment variables (gitignored)
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies and scripts
├── README.md                # This file
└── server.js                # Main server file
```

## Usage Example (cURL)

```bash
# Register a new user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Create a task (replace TOKEN with actual token)
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "title": "Learn Express.js",
    "description": "Master Express.js framework",
    "priority": "high",
    "dueDate": "2026-12-31"
  }'

# Get all tasks
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer TOKEN"

# Get task analytics
curl -X GET http://localhost:5000/api/tasks/analytics \
  -H "Authorization: Bearer TOKEN"
```

## Validation

The API includes comprehensive input validation:

- **Email:** Must be a valid email format
- **Password:** Minimum 6 characters
- **Task Title:** Required and non-empty
- **Task Status:** Must be one of `todo`, `in-progress`, `completed`
- **Task Priority:** Must be one of `low`, `medium`, `high`
- **Due Date:** Must be a valid date format

## Error Handling

All errors are returned with appropriate HTTP status codes and descriptive messages:

```json
{
  "message": "Invalid credentials",
  "status": 400
}
```

Common status codes:
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- ✅ Password hashing with bcryptjs (salt: 10)
- ✅ JWT token-based authentication
- ✅ CORS enabled for cross-origin requests
- ✅ Secure password comparison
- ✅ User isolation (users can only access their own tasks)
- ✅ Input validation and sanitization

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | 5000 | Server port |
| `NODE_ENV` | development | Environment mode |
| `MONGO_URI` | mongodb://127.0.0.1:27017/task-manager | MongoDB connection string |
| `JWT_SECRET` | supersecretjwtkey | Secret key for JWT signing |
| `JWT_EXPIRE` | 7d | JWT token expiration time |

## Running Tests

```bash
npm test
```

## Performance Tips

1. **Indexing:** MongoDB automatically indexes the `email` field for faster lookups
2. **Pagination:** Consider adding pagination for large task lists
3. **Caching:** Implement Redis for frequently accessed data
4. **Rate Limiting:** Add rate limiting middleware for production

## Future Enhancements

- [ ] Task categories/tags
- [ ] Task subtasks
- [ ] User profiles and avatars
- [ ] Task reminders and notifications
- [ ] Task templates
- [ ] Collaboration features (share tasks)
- [ ] Advanced filtering and sorting
- [ ] Task attachments
- [ ] Audit logs
- [ ] API rate limiting

## Troubleshooting

### MongoDB Connection Error
```
Failed to connect to MongoDB: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running. Start it with `mongod` command.

### Invalid Token
```
Token is not valid
```
**Solution:** Ensure the token is passed in the `Authorization` header with `Bearer` prefix.

### Task Not Found
```
Task not found
```
**Solution:** Make sure the task ID is valid and belongs to the authenticated user.

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please create an issue in the repository.
