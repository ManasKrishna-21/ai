import React, { useState } from 'react';
import config from './Activity9.config.json';
import styles from './Activity9.module.css';

const DATASET = [
  { id: 1, text: '1. "Can you turn off the radio in the study room?"', correct: 'control' },
  { id: 2, text: '2. "Is it raining outside right now?"', correct: 'weather' },
  { id: 3, text: '3. "Play some soft jazz music in the background."', correct: 'music' },
  { id: 4, text: '4. "Start the kitchen space heater on high power."', correct: 'control' },
  { id: 5, text: '5. "What is the weather forecast for tomorrow?"', correct: 'weather' }
];

export default function Activity9() {
  const [selections, setSelections] = useState({
    1: '',
    2: '',
    3: '',
    4: '',
    5: ''
  });
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleSelect = (id, val) => {
    if (completed) return;
    setSelections(prev => ({ ...prev, [id]: val }));
  };

  const handleVerify = () => {
    let allOk = true;
    for (const item of DATASET) {
      if (selections[item.id] !== item.correct) {
        allOk = false;
      }
    }

    if (allOk) {
      setFeedback('🎉 Outstanding classification! You trained the classifier with 100% training accuracy. The model can now route queries like these to the correct microservice handler based on classified intent categories!');
      setCompleted(true);
    } else {
      setFeedback('❌ Classification mismatch. Check the queries! Remember: requesting actions on appliances corresponds to "ControlActuator"; weather and raining queries correspond to "CheckWeather".');
    }
  };

  const resetActivity = () => {
    setSelections({ 1: '', 2: '', 3: '', 4: '', 5: '' });
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🧠 Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Dataset training */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Training Dataset Tagging</h2>
          <p className={styles.panelSubtitle}>Tag each user phrase to train the NLU intent model:</p>

          <div className={styles.datasetList}>
            {DATASET.map(item => (
              <div key={item.id} className={styles.phraseCard}>
                <p className={styles.phraseText}>{item.text}</p>
                <select
                  value={selections[item.id]}
                  onChange={(e) => handleSelect(item.id, e.target.value)}
                  className={styles.intentSelect}
                  disabled={completed}
                >
                  <option value="">-- Choose Target Intent --</option>
                  <option value="control">ControlActuator (Toggle Smart Devices)</option>
                  <option value="weather">CheckWeather (Get Sensor telemetries)</option>
                  <option value="music">PlayMusic (Media Player controls)</option>
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Intent mappings breakdown */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📊 Intent Classification Health</h2>
          <p className={styles.panelSubtitle}>Model parsing logs and accuracy checks:</p>

          <div className={styles.accuracyBox}>
            <div className={styles.accuracyMetric}>
              <span>Accuracy:</span>
              <strong>{completed ? '100%' : '0%'}</strong>
            </div>
            <div className={styles.accuracyMetric}>
              <span>Model Status:</span>
              <strong style={{ color: completed ? '#10b981' : '#f59e0b' }}>
                {completed ? '🟢 Ready for Deployment' : '🟡 Training Incomplete'}
              </strong>
            </div>
          </div>

          <div className={styles.intentDetails}>
            <div className={styles.detailItem}>
              <strong>⚡ ControlActuator</strong>
              <p>Triggered by actions requesting hardware power/intensity changes on lights, heaters, switches.</p>
            </div>
            <div className={styles.detailItem}>
              <strong>🌡️ CheckWeather</strong>
              <p>Triggered by queries asking about environmental measurements (temperature, rain probability, wind speed).</p>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Train Intent Model
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Train Again 🔄
              </button>
            )}
          </div>
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Intent Recognition** (or Classification) uses NLP classification layers to determine the high-level goal of a sentence.
            By extracting semantic categories rather than performing direct keyword string matching, assistants handle variation (e.g. mapping "turn on", "activate", "start" all to <code>ControlActuator</code>).
          </p>
        </div>
      </footer>
    </div>
  );
}
