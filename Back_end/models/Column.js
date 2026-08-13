const mongoose = require('mongoose');

const columnSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a column title'],
      trim: true
    },
    boardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Board',
      required: true
    },
    order: {
      type: Number,
      default: 0
    },
    color: {
      type: String,
      default: '#94A3B8'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Column', columnSchema);
