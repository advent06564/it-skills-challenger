const mongoose = require('mongoose');

const scenarioSchema = new mongoose.Schema({
  scenarioId: { type: String, required: true, unique: true },
  difficulty: { type: String, required: true },
  category: { type: String, required: true },
  scenario: {
    title: { type: String, required: true },
    description: { type: String, required: true },
    environment_data: { type: Map, of: String }
  },
  question: { type: String, required: true },
  options: [{
    id: { type: String, required: true },
    text: { type: String, required: true }
  }],
  correct_option_id: { type: String, required: true },
  explanation: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Scenario', scenarioSchema);
