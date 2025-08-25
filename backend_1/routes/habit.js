const express = require('express');
const router = express.Router();
const Habit = require('../models/Habit');

// Add a new habit
router.post('/', async (req, res) => {
  try {
    const { userId, name, date, time, reminder } = req.body;
    const habit = new Habit({
      user: userId,
      name,
      date,
      time,
      reminder
    });
    await habit.save();
    res.json(habit);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get habits by user and date
router.get('/:userId/:date', async (req, res) => {
  try {
    const { userId, date } = req.params;
    const start = new Date(date + 'T00:00:00');
    const end = new Date(date + 'T23:59:59');
    const habits = await Habit.find({
      user: userId,
      date: { $gte: start, $lte: end }
    });
    res.json(habits);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update habit (mark completed)
router.patch('/:habitId/complete', async (req, res) => {
  try {
    const { habitId } = req.params;
    const habit = await Habit.findById(habitId);
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    habit.completed = true;
    await habit.save();
    res.json(habit);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
