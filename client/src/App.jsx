import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [scenario, setScenario] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState('');
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    fetchScenario();
  }, []);

  const fetchScenario = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/scenario/random');
      setScenario(res.data);
      setFeedback(null);
      setSelectedOption('');
    } catch (err) {
      console.error('Error fetching scenario:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedOption) return;
    try {
      const res = await axios.post('http://localhost:5000/api/scenario/submit', {
        scenarioId: scenario.scenarioId,
        selectedOptionId: selectedOption
      });
      setFeedback(res.data);
    } catch (err) {
      console.error('Error submitting answer:', err);
    }
  };

  if (loading) return <div className="loading">Loading Challenge...</div>;
  if (!scenario) return <div className="error">No scenarios found.</div>;

  return (
    <div className="app-container">
      <header>
        <h1>IT Skills Challenger</h1>
        <div className="stats">XP: 0 | Level: 1</div>
      </header>

      <main className="main-content">
        <section className="scenario-panel">
          <h2>{scenario.scenario.title}</h2>
          <p className="difficulty">Difficulty: {scenario.difficulty}</p>
          <div className="description">
            <p>{scenario.scenario.description}</p>
          </div>
          <div className="environment-data">
            {Object.entries(scenario.scenario.environment_data).map(([key, value]) => (
              <div key={key} className="data-box">
                <h3>{key.replace(/_/g, ' ').toUpperCase()}</h3>
                <pre>{value}</pre>
              </div>
            ))}
          </div>
        </section>

        <section className="interaction-panel">
          <div className="question-box">
            <h3>Question</h3>
            <p>{scenario.question}</p>
            <div className="options">
              {scenario.options.map(option => (
                <label key={option.id} className={`option ${selectedOption === option.id ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="option"
                    value={option.id}
                    checked={selectedOption === option.id}
                    onChange={(e) => setSelectedOption(e.target.value)}
                  />
                  {option.text}
                </label>
              ))}
            </div>
            <button onClick={handleSubmit} disabled={!selectedOption || feedback}>Submit Answer</button>
          </div>

          {feedback && (
            <div className={`feedback ${feedback.isCorrect ? 'correct' : 'incorrect'}`}>
              <h4>{feedback.isCorrect ? 'Correct!' : 'Incorrect'}</h4>
              <p>{feedback.explanation}</p>
              <button onClick={fetchScenario}>Next Challenge</button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
