const express = require('express');
const router = express.Router();
const {
  getColumns,
  createColumn,
  updateColumn,
  deleteColumn
} = require('../controllers/columnController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getColumns)
  .post(protect, createColumn);

router.route('/:id')
  .put(protect, updateColumn)
  .delete(protect, deleteColumn);

module.exports = router;
