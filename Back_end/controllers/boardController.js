const Board = require('../models/Board');
const Column = require('../models/Column');
const Task = require('../models/Task');

// @desc    Get all boards for user
// @route   GET /api/boards
// @access  Private
const getBoards = async (req, res) => {
  try {
    const boards = await Board.find({
      $or: [{ owner: req.user._id }, { members: req.user._id }]
    })
      .populate('owner', 'name email ')
      .populate('members', 'name email ')
      .sort({ updatedAt: -1 });

    res.json(boards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single board by ID with columns & tasks
// @route   GET /api/boards/:id
// @access  Private
const getBoardById = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id)
      .populate('owner', 'name email ')
      .populate('members', 'name email ');

    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }

    const columns = await Column.find({ boardId: board._id }).sort({ order: 1 });
    const tasks = await Task.find({ boardId: board._id })
      .populate('assignees', 'name email ')
      .sort({ order: 1 });

    res.json({
      board,
      columns,
      tasks
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new board
// @route   POST /api/boards
// @access  Private
const createBoard = async (req, res) => {
  try {
    const { title, description, category, color } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Board title is required' });
    }

    const board = await Board.create({
      title,
      description: description || '',
      category: category || 'General',
      color: color || '#6366F1',
      owner: req.user._id,
      members: [req.user._id]
    });

    // Create default columns for new board
    const defaultColumns = ['To Do', 'In Progress', 'Done'];
    const createdColumns = [];

    for (let i = 0; i < defaultColumns.length; i++) {
      const col = await Column.create({
        title: defaultColumns[i],
        boardId: board._id,
        order: i,
        color: i === 0 ? '#64748B' : i === 1 ? '#3B82F6' : '#22C55E'
      });
      createdColumns.push(col);
    }

    res.status(201).json({
      board,
      columns: createdColumns
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update board details
// @route   PUT /api/boards/:id
// @access  Private
const updateBoard = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);

    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }

    const updatedBoard = await Board.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    )
      .populate('owner', 'name email ')
      .populate('members', 'name email ');

    res.json(updatedBoard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete board
// @route   DELETE /api/boards/:id
// @access  Private
const deleteBoard = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);

    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }

    // Cascade delete columns and tasks associated with this board
    await Column.deleteMany({ boardId: board._id });
    await Task.deleteMany({ boardId: board._id });
    await board.deleteOne();

    res.json({ message: 'Board and related columns/tasks removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBoards,
  getBoardById,
  createBoard,
  updateBoard,
  deleteBoard
};
