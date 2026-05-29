import React, { useState } from 'react';
import config from './Activity13.config.json';
import styles from './Activity13.module.css';

const MISCLASSIFIED = [
  { id: 1, text: '“Can you toggle the study bedroom lamp?”', current: 'PlayMusic', correct: 'control' },
  { id: 2, text: '“Queue up some classic piano music.”', current: 'CheckWeather', correct: 'music' },
  { id: 3, text: '“Tell me if it will snow tomorrow.”', current: 'ControlActuator', correct: 'weather' }
];

export default function Activity13() {
  const [corrections, setCorrections] = useState({
    1: '',
    2: '',
    3: ''
  });
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSelect = (id, val) => {
    if (completed || isUpdating) return;
    setCorrections(prev => ({ ...prev, [id]: val }));
  };

  const handleVerify = () => {
    let allOk = true;
    for (const item of MISCLASSIFIED) {
      if (corrections[item.id] !== item.correct) {
        allOk = false;
      }
    }

    if (allOk) {
      setIsUpdating(true);
      setFeedback('⚙️ Re-weighting parameters and running stochastic gradient descent optimizer...');
      setTimeout(() => {
        setIsUpdating(false);
        setFeedback('🎉 Retraining complete! The corrected labels updated the model weights. The three sentences now correctly resolve to their respective intents, achieving 100% test diagnostic coverage!');
        setCompleted(true);
      }, 2000);
    } else {
      setFeedback('❌ Misclassifications remain. Check your corrections: toggle light is control; classic piano is music; snow forecast is weather!');
    }
  };

  const resetActivity = () => {
    setCorrections({ 1: '', 2: '', 3: '' });
    setFeedback('');
    setCompleted(false);
    setIsUpdating(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🧠 Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Logs */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Misclassified Incident Logs</h2>
          <p className={styles.panelSubtitle}>Override the bad predictions with correct intent mappings:</p>

          <div className={styles.logsList}>
            {MISCLASSIFIED.map(item => (
              <div key={item.id} className={styles.logCard}>
                <p className={styles.phraseText}>{item.text}</p>
                <div className={styles.diagnosticRow}>
                  <span className={styles.badPrediction}>❌ Pred: <code>{item.current}</code></span>
                  <select
                    value={corrections[item.id]}
                    onChange={(e) => handleSelect(item.id, e.target.value)}
                    className={styles.correctSelect}
                    disabled={completed || isUpdating}
                  >
                    <option value="">-- Apply Correction --</option>
                    <option value="control">ControlActuator</option>
                    <option value="weather">CheckWeather</option>
                    <option value="music">PlayMusic</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Network health */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🔄 Feedback Loop Training Console</h2>
          <p className={styles.panelSubtitle}>Watch the database vector weights update in real time:</p>

          <div className={styles.progressBox}>
            <div className={styles.progressBar}>
              <div
                className={`${styles.progressFill} ${isUpdating ? styles.fillAnimated : ''} ${completed ? styles.fillDone : ''}`}
              />
            </div>
            <div className={styles.progressLabel}>
              <span>Status:</span>
              <strong>{isUpdating ? '⚙️ Re-weighting vectors...' : completed ? '🟢 Deployment Ready' : '🟡 Awaiting corrections'}</strong>
            </div>
          </div>

          <div className={styles.explanationBox}>
            <p>
              In production AI systems, user feedback loops capture failures (e.g. thumbs down on an assistant reply) and add the incident to audit tables for supervised alignment steps.
            </p>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : isUpdating ? styles.feedbackLoading : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify} disabled={isUpdating}>
                {isUpdating ? 'Retraining...' : '🔬 Retrain Intent Weights'}
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Audit 🔄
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
            **Feedback Loops** drive reinforcement learning models.
            By identifying training misclassifications, submitting correct overrides, and adjusting connection weights, software engineers continuously guide models toward improved classification accuracy.
          </p>
        </div>
      </footer>
    </div>
  );
}
