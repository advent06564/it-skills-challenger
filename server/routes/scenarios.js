const express = require('express');
const router = express.Router();
const Scenario = require('../models/Scenario');

// GET /api/scenario/random - Fetch a random challenge
router.get('/random', async (req, res) => {
  try {
    const count = await Scenario.countDocuments();
    const random = Math.floor(Math.random() * count);
    const scenario = await Scenario.findOne().skip(random);
    
    if (!scenario) {
      return res.status(404).json({ message: 'No scenarios found' });
    }
    
    // Don't send the correct answer to the client
    const scenarioData = scenario.toObject();
    delete scenarioData.correct_option_id;
    delete scenarioData.explanation;
    
    res.json(scenarioData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/scenario/submit - Check answer
router.post('/submit', async (req, res) => {
  const { scenarioId, selectedOptionId } = req.body;
  
  try {
    const scenario = await Scenario.findOne({ scenarioId });
    
    if (!scenario) {
      return res.status(404).json({ message: 'Scenario not found' });
    }
    
    const isCorrect = scenario.correct_option_id === selectedOptionId;
    
    res.json({
      isCorrect,
      correctOptionId: isCorrect ? undefined : scenario.correct_option_id,
      explanation: scenario.explanation
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
