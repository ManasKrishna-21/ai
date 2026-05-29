import React, { useState } from 'react';
import config from './Activity1.config.json';
import styles from './Activity1.module.css';

const SCENARIOS = [
  {
    id: 's1',
    text: 'Calculating sales tax: Tax = Subtotal * 0.05',
    type: 'rule',
    explanation: 'Follows a fixed mathematical formula written directly by the programmer.'
  },
  {
    id: 's2',
    text: 'Recommending movies: Suggesting titles based on what users with similar watch history liked',
    type: 'ml',
    explanation: 'Learns preferences dynamically from historical data instead of hardcoded rules.'
  },
  {
    id: 's3',
    text: 'Smart Spam Filter: Detecting spam emails by learning features from millions of past emails',
    type: 'ml',
    explanation: 'Identifies spam patterns automatically using a training dataset.'
  },
  {
    id: 's4',
    text: 'Simple Traffic Light: Wait 30 seconds green, wait 5 seconds yellow, switch to red',
    type: 'rule',
    explanation: 'Operates on strict time rules predefined in the controller logic.'
  }
];

export default function Activity1() {
  const [selections, setSelections] = useState({}); // scenarioId -> 'rule' | 'ml'
  const [activeScenario, setActiveScenario] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const selectScenario = (scenario) => {
    setActiveScenario(scenario);
    setFeedback(`Selected: "${scenario.text}". Which bin does this belong to?`);
  };

  const placeInBin = (binType) => {
    if (!activeScenario) return;

    const nextSelections = { ...selections, [activeScenario.id]: binType };
    setSelections(nextSelections);
    setActiveScenario(null);

    const totalPlaced = Object.keys(nextSelections).length;
    if (totalPlaced === SCENARIOS.length) {
      const correctCount = SCENARIOS.filter(s => nextSelections[s.id] === s.type).length;
      if (correctCount === SCENARIOS.length) {
        setFeedback('🎉 Correct! You successfully classified all programming paradigms!');
        setCompleted(true);
      } else {
        setFeedback(`❌ Not quite! ${correctCount}/${SCENARIOS.length} scenarios are correct. Reset and try again!`);
      }
    } else {
      setFeedback(`Placed! ${SCENARIOS.length - totalPlaced} remaining.`);
    }
  };

  const resetActivity = () => {
    setSelections({});
    setActiveScenario(null);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🤖 Grade 7 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      {/* Visual Explanation Diagram */}
      <section className={styles.diagramSection}>
        <div className={styles.diagramCard}>
          <h3>📜 Rule-Based Programming</h3>
          <div className={styles.diagramFlow}>
            <span className={styles.flowItem}>📊 Data</span>
            <span className={styles.flowArrow}>+</span>
            <span className={styles.flowItem}>✍️ Rules (Code)</span>
            <span className={styles.flowArrow}>➔</span>
            <span className={styles.flowResult}>💡 Answers</span>
          </div>
        </div>
        <div className={styles.diagramCard}>
          <h3>🧠 Machine Learning</h3>
          <div className={styles.diagramFlow}>
            <span className={styles.flowItem}>📊 Data</span>
            <span className={styles.flowArrow}>+</span>
            <span className={styles.flowItem}>💡 Answers</span>
            <span className={styles.flowArrow}>➔</span>
            <span className={styles.flowResult}>✍️ Rules (Model)</span>
          </div>
        </div>
      </section>

      <div className={styles.mainGrid}>
        {/* Left Panel: Scenario Deck */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Scenarios Pool</h2>
          <p className={styles.panelSubtitle}>Select a scenario below and match it to the correct programming bin:</p>

          <div className={styles.deck}>
            {SCENARIOS.map(s => {
              const assignedBin = selections[s.id];
              const isSelected = activeScenario?.id === s.id;
              if (assignedBin) return null;

              return (
                <button
                  key={s.id}
                  onClick={() => selectScenario(s)}
                  className={`${styles.scenarioCard} ${isSelected ? styles.selectedCard : ''}`}
                >
                  <span className={styles.scenarioIcon}>📋</span>
                  <p className={styles.scenarioText}>{s.text}</p>
                </button>
              );
            })}

            {Object.keys(selections).length === SCENARIOS.length && !completed && (
              <div className={styles.allPlaced}>
                <p>All scenarios placed! Checking results...</p>
              </div>
            )}
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : ''}`}>
              <p>{feedback}</p>
            </div>
          )}

          <button className={styles.btnReset} onClick={resetActivity}>
            Reset Activity 🔄
          </button>
        </div>

        {/* Right Panel: Classify Bins */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📥 Categorization Bins</h2>
          <p className={styles.panelSubtitle}>Click on a bin to place your selected scenario.</p>

          <div className={styles.binsContainer}>
            {/* Rule-Based Bin */}
            <div 
              className={`${styles.bin} ${styles.ruleBin}`}
              onClick={() => placeInBin('rule')}
            >
              <div className={styles.binHeader}>
                <h3>📜 Rule-Based Bin</h3>
                <span className={styles.binBadge}>Programmer writes rules</span>
              </div>
              <div className={styles.binContent}>
                {SCENARIOS.filter(s => selections[s.id] === 'rule').map(s => (
                  <div key={s.id} className={styles.placedItem}>
                    <span className={styles.checkIcon}>✅</span>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Machine Learning Bin */}
            <div 
              className={`${styles.bin} ${styles.mlBin}`}
              onClick={() => placeInBin('ml')}
            >
              <div className={styles.binHeader}>
                <h3>🧠 Machine Learning Bin</h3>
                <span className={styles.binBadge}>System learns rules</span>
              </div>
              <div className={styles.binContent}>
                {SCENARIOS.filter(s => selections[s.id] === 'ml').map(s => (
                  <div key={s.id} className={styles.placedItem}>
                    <span className={styles.checkIcon}>✅</span>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>🧠🌟🚀</div>
            <h2>Paradigm Pioneer!</h2>
            <p>
              You've mastered the core paradigm shift!
              **Rule-Based** coding requires a human to pre-define all conditions.
              **Machine Learning** allows algorithms to derive rules directly from training datasets.
            </p>
            <div className={styles.explanationsList}>
              {SCENARIOS.map(s => (
                <div key={s.id} className={styles.explanationItem}>
                  <strong>{s.text.split(':')[0]}:</strong> {s.explanation}
                </div>
              ))}
            </div>
            <button className={styles.btnPlayAgain} onClick={resetActivity}>
              Explore Again 🔄
            </button>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Traditional rule-based programming uses explicit if/else conditions.
            This works well for simple math or logic.
            However, for complex tasks like image analysis or language translation, we have too many rules for humans to write.
            Machine Learning shifts the burden by letting the computer write the rules after examining a training dataset!
          </p>
        </div>
      </footer>
    </div>
  );
}
