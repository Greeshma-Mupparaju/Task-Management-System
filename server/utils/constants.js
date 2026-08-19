// Constant values for the API

const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed'
};

const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
};

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_ERROR: 500
};

const ERROR_MESSAGES = {
  INVALID_EMAIL: 'Invalid email format',
  INVALID_PASSWORD: 'Password must be at least 6 characters',
  USER_EXISTS: 'User already exists',
  USER_NOT_FOUND: 'User not found',
  INVALID_CREDENTIALS: 'Invalid email or password',
  NO_TOKEN: 'No token provided',
  INVALID_TOKEN: 'Invalid token',
  TASK_NOT_FOUND: 'Task not found',
  TITLE_REQUIRED: 'Task title is required',
  SERVER_ERROR: 'Internal server error'
};

module.exports = {
  TASK_STATUS,
  TASK_PRIORITY,
  HTTP_STATUS,
  ERROR_MESSAGES
};
