const express = require('express');
const Task = require('../models/Task');
const auth = require('../middleware/auth');
const { validateTask } = require('../utils/validation');

const router = express.Router();

router.use(auth);

router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message || 'Server error' 
    });
  }
});

router.post('/', async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  // Validate input
  const validation = validateTask(title, description, status, priority, dueDate);
  if (!validation.isValid) {
    return res.status(400).json({ 
      success: false,
      message: 'Validation failed',
      errors: validation.errors 
    });
  }

  try {
    const task = await Task.create({
      user: req.user.id,
      title,
      description: description || '',
      status: status || 'todo',
      priority: priority || 'medium',
      dueDate: dueDate || null
    });

    res.status(201).json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message || 'Task creation failed' 
    });
  }
});

router.get('/analytics', async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });

    const stats = {
      total: tasks.length,
      completed: tasks.filter((task) => task.status === 'completed').length,
      inProgress: tasks.filter((task) => task.status === 'in-progress').length,
      todo: tasks.filter((task) => task.status === 'todo').length,
      highPriority: tasks.filter((task) => task.priority === 'high').length,
      mediumPriority: tasks.filter((task) => task.priority === 'medium').length,
      lowPriority: tasks.filter((task) => task.priority === 'low').length
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message || 'Analytics failed' 
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ 
        success: false,
        message: 'Task not found' 
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message || 'Task retrieval failed' 
    });
  }
});

router.put('/:id', async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ 
        success: false,
        message: 'Task not found' 
      });
    }

    const validation = validateTask(
      title !== undefined ? title : task.title,
      description !== undefined ? description : task.description,
      status !== undefined ? status : task.status,
      priority !== undefined ? priority : task.priority,
      dueDate !== undefined ? dueDate : task.dueDate
    );
    if (!validation.isValid) {
      return res.status(400).json({ 
        success: false,
        message: 'Validation failed',
        errors: validation.errors 
      });
    }

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;
    if (priority !== undefined) task.priority = priority;
    if (dueDate !== undefined) task.dueDate = dueDate;

    const updatedTask = await task.save();
    res.status(200).json({
      success: true,
      data: updatedTask
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message || 'Task update failed' 
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ 
        success: false,
        message: 'Task not found' 
      });
    }

    res.status(200).json({ 
      success: true,
      message: 'Task deleted successfully' 
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message || 'Task deletion failed' 
    });
  }
});

module.exports = router;
