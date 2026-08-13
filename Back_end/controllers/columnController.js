const Column = require('../models/Column');
const Task = require('../models/Task');

// @desc    Get columns for a board
// @route   GET /api/columns?boardId=xyz
// @access  Private
const getColumns = async (req, res) => {
  try {
    const { boardId } = req.query;
    if (!boardId) {
      return res.status(400).json({ message: 'boardId query parameter is required' });
    }

    const columns = await Column.find({ boardId }).sort({ order: 1 });
    res.json(columns);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a column
// @route   POST /api/columns
// @access  Private
const createColumn = async (req, res) => {
  try {
    const { title, boardId, color, order } = req.body;

    if (!title || !boardId) {
      return res.status(400).json({ message: 'Title and boardId are required' });
    }

    // Determine default order if not specified
    let columnOrder = order;
    if (columnOrder === undefined) {
      const count = await Column.countDocuments({ boardId });
      columnOrder = count;
    }

    const column = await Column.create({
      title,
      boardId,
      color: color || '#94A3B8',
      order: columnOrder
    });

    res.status(201).json(column);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update column
// @route   PUT /api/columns/:id
// @access  Private
const updateColumn = async (req, res) => {
  try {
    const column = await Column.findById(req.params.id);

    if (!column) {
      return res.status(404).json({ message: 'Column not found' });
    }

    const updatedColumn = await Column.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.json(updatedColumn);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete column
// @route   DELETE /api/columns/:id
// @access  Private
const deleteColumn = async (req, res) => {
  try {
    const column = await Column.findById(req.params.id);

    if (!column) {
      return res.status(404).json({ message: 'Column not found' });
    }

    // Delete tasks in column
    await Task.deleteMany({ columnId: column._id });
    await column.deleteOne();

    res.json({ message: 'Column and its tasks deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getColumns,
  createColumn,
  updateColumn,
  deleteColumn
};
