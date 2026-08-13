const Task = require('../models/Task');

// @desc    Get tasks (filtered by boardId or columnId)
// @route   GET /api/tasks?boardId=xyz&columnId=abc
// @access  Private
const getTasks = async (req, res) => {
  try {
    const { boardId, columnId } = req.query;
    const filter = {};

    if (boardId) filter.boardId = boardId;
    if (columnId) filter.columnId = columnId;

    const tasks = await Task.find(filter)
      .populate('assignees', 'name email ')
      .sort({ order: 1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get task by ID
// @route   GET /api/tasks/:id
// @access  Private
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignees', 'name email ');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  try {
    const { title, description, boardId, columnId, status, priority, dueDate, assignees, tags, subtasks } = req.body;

    if (!title || !boardId) {
      return res.status(400).json({ message: 'Title and boardId are required' });
    }

    const count = await Task.countDocuments({ boardId, columnId });

    const task = await Task.create({
      title,
      description: description || '',
      boardId,
      columnId,
      status: status || 'To Do',
      priority: priority || 'Medium',
      dueDate,
      assignees: assignees || [],
      tags: tags || [],
      subtasks: subtasks || [],
      order: count
    });

    const populatedTask = await Task.findById(task._id).populate('assignees', 'name email');

    res.status(201).json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update task details
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    ).populate('assignees', 'name email ');

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await task.deleteOne();
    res.json({ message: 'Task removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
