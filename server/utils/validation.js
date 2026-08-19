// Email validation
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation (min 6 characters)
const isValidPassword = (password) => {
  return password && password.length >= 6;
};

// Task status validation
const isValidStatus = (status) => {
  return ['todo', 'in-progress', 'completed'].includes(status);
};

// Task priority validation
const isValidPriority = (priority) => {
  return ['low', 'medium', 'high'].includes(priority);
};

// Validate registration input
const validateRegistration = (name, email, password) => {
  const errors = [];

  if (!name || name.trim().length === 0) {
    errors.push('Name is required');
  }

  if (!email || !isValidEmail(email)) {
    errors.push('Valid email is required');
  }

  if (!password || !isValidPassword(password)) {
    errors.push('Password must be at least 6 characters long');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Validate task input
const validateTask = (title, description, status, priority, dueDate) => {
  const errors = [];

  if (!title || title.trim().length === 0) {
    errors.push('Task title is required');
  }

  if (status && !isValidStatus(status)) {
    errors.push('Invalid task status');
  }

  if (priority && !isValidPriority(priority)) {
    errors.push('Invalid task priority');
  }

  if (dueDate && isNaN(Date.parse(dueDate))) {
    errors.push('Invalid due date format');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = {
  isValidEmail,
  isValidPassword,
  isValidStatus,
  isValidPriority,
  validateRegistration,
  validateTask
};
