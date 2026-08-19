# Task Management System

A full-stack task management application with React, Express, MongoDB, JWT authentication, task CRUD operations, filtering, sorting, priorities, due dates, and task analytics.

## Project Structure

```text
task-management-system/
├── client/       # React frontend
└── server/       # Express API and MongoDB models
```

## Tech Stack

- Frontend: React 18, React Router, Create React App
- Backend: Node.js, Express, Mongoose
- Database: MongoDB
- Authentication: JWT and bcryptjs

## Setup

### Prerequisites

- Node.js 18 or newer
- MongoDB Community Server running locally, or a MongoDB connection string

### Backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task-manager
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRE=7d
```

Start the API:

```bash
npm start
```

The API runs at `http://localhost:5000`.

### Frontend

```bash
cd client
npm install
npm start
```

Open `http://localhost:3000`. The frontend uses `http://localhost:5000` by default. To change it, create `client/.env`:

```env
REACT_APP_API_URL=http://localhost:5000
```

## API Endpoints

All task endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Create a user and return a token |
| POST | `/api/auth/login` | Authenticate a user and return a token |
| GET | `/api/tasks` | List the current user's tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Get one task |
| PUT | `/api/tasks/:id` | Partially update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/analytics` | Get task statistics |

Example task body:

```json
{
	"title": "Complete project",
	"description": "Finish the API project",
	"status": "todo",
	"priority": "high",
	"dueDate": "2026-12-31"
}
```

Valid statuses are `todo`, `in-progress`, and `completed`. Valid priorities are `low`, `medium`, and `high`.

The Postman collection is available at `server/API_POSTMAN_COLLECTION.json`.

## Design Decisions

- JWT authentication keeps protected task requests stateless.
- Passwords are hashed with bcryptjs and are excluded from normal user queries.
- Every task query is scoped to the authenticated user to prevent cross-user access.
- Task updates are partial, so the frontend can change only priority or status without resubmitting every field.
- React keeps task interactions immediate while the API remains the source of truth.
- The dashboard uses restrained green, cream, and gold styling to support a calm, work-focused task workflow.
- Priority controls, filters, sorting, due-date warnings, and confirmation feedback support frequent task management.

## Production Build

```bash
cd client
npm run build
```

Deploy the generated `client/build` directory and configure `REACT_APP_API_URL` to the live backend URL. Deploy the backend with a production MongoDB connection string and a strong `JWT_SECRET`.
