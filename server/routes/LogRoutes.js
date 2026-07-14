const express = require('express');
const router = express.Router();
const TimeLog = require('../models/TimeLog');

// POST - Save time log
router.post('/log', async (req, res) => {
  const { site, timeSpent } = req.body;
  try {
    const newLog = new TimeLog({ site, timeSpent });
    await newLog.save();
    res.status(201).send("✅ Time log saved!");
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - All logs
router.get('/logs', async (req, res) => {
  try {
    const logs = await TimeLog.find().sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

