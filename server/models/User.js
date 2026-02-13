const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  xp: { type: Number, default: 0 },
  stats: {
    scenariosSolved: { type: Number, default: 0 },
    accuracy: { type: Number, default: 0 }
  },
  badges: [String]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
