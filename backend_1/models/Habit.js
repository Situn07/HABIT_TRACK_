const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: Date },
  reminder: { type: Boolean, default: false },
  completed: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Habit', habitSchema);
