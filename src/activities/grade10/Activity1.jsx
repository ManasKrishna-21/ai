import React, { useState } from 'react';
import config from './Activity1.config.json';
import styles from './Activity1.module.css';

export default function Activity1() {
  const [inputVal, setInputVal] = useState('');
  const [hiddenVal, setHiddenVal] = useState('');
  const [outputVal, setOutputVal] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleVerify = () => {
    if (inputVal === 'sensors' && hiddenVal === 'calculations' && outputVal === 'decisions') {
      setFeedback('🎉 Network architecture validated! The layer routing matches. Input layers swallow raw sensor numbers, hidden layers perform the heavy matrix weights and non-linear mapping, and output layers generate final classifications!');
      setCompleted(true);
    } else {
      setFeedback('❌ Connection configuration mismatch. Remember: Input feeds raw data (Sensors), Hidden does calculations, and Output issues decisions.');
    }
  };

  const resetActivity = () => {
    setInputVal('');
    setHiddenVal('');
    setOutputVal('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🧠 Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: visual connections graph */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🕸️ Network Node Structure</h2>
          <p className={styles.panelSubtitle}>Configure the logical roles for each layer column:</p>

          <div className={styles.networkCanvas}>
            {/* Input Column */}
            <div className={styles.layerCol}>
              <div className={`${styles.node} ${styles.inputNode}`}>X₁</div>
              <div className={`${styles.node} ${styles.inputNode}`}>X₂</div>
              <div className={styles.selectBox}>
                <select value={inputVal} onChange={(e) => setInputVal(e.target.value)} disabled={completed} className={styles.layerSelect}>
                  <option value="">-- Choose Role --</option>
                  <option value="sensors">Sensors (Raw Data)</option>
                  <option value="calculations">Calculations (Weights)</option>
                  <option value="decisions">Decisions (Predictions)</option>
                </select>
              </div>
            </div>

            {/* Connecting lines spacer */}
            <div className={styles.connections}>
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 0 30 L 100 20" className={`${styles.link} ${completed ? styles.activeLink : ''}`} />
                <path d="M 0 30 L 100 50" className={`${styles.link} ${completed ? styles.activeLink : ''}`} />
                <path d="M 0 30 L 100 80" className={`${styles.link} ${completed ? styles.activeLink : ''}`} />
                <path d="M 0 70 L 100 20" className={`${styles.link} ${completed ? styles.activeLink : ''}`} />
                <path d="M 0 70 L 100 50" className={`${styles.link} ${completed ? styles.activeLink : ''}`} />
                <path d="M 0 70 L 100 80" className={`${styles.link} ${completed ? styles.activeLink : ''}`} />
              </svg>
            </div>

            {/* Hidden Column */}
            <div className={styles.layerCol}>
              <div className={`${styles.node} ${styles.hiddenNode}`}>H₁</div>
              <div className={`${styles.node} ${styles.hiddenNode}`}>H₂</div>
              <div className={`${styles.node} ${styles.hiddenNode}`}>H₃</div>
              <div className={styles.selectBox}>
                <select value={hiddenVal} onChange={(e) => setHiddenVal(e.target.value)} disabled={completed} className={styles.layerSelect}>
                  <option value="">-- Choose Role --</option>
                  <option value="sensors">Sensors (Raw Data)</option>
                  <option value="calculations">Calculations (Weights)</option>
                  <option value="decisions">Decisions (Predictions)</option>
                </select>
              </div>
            </div>

            {/* Connecting lines spacer 2 */}
            <div className={styles.connections}>
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 0 20 L 100 50" className={`${styles.link} ${completed ? styles.activeLink : ''}`} />
                <path d="M 0 50 L 100 50" className={`${styles.link} ${completed ? styles.activeLink : ''}`} />
                <path d="M 0 80 L 100 50" className={`${styles.link} ${completed ? styles.activeLink : ''}`} />
              </svg>
            </div>

            {/* Output Column */}
            <div className={styles.layerCol}>
              <div className={`${styles.node} ${styles.outputNode}`}>Y₁</div>
              <div className={styles.selectBox}>
                <select value={outputVal} onChange={(e) => setOutputVal(e.target.value)} disabled={completed} className={styles.layerSelect}>
                  <option value="">-- Choose Role --</option>
                  <option value="sensors">Sensors (Raw Data)</option>
                  <option value="calculations">Calculations (Weights)</option>
                  <option value="decisions">Decisions (Predictions)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Network metrics and status */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Training Diagnostics</h2>
          <p className={styles.panelSubtitle}>Current neural network state status:</p>

          <div className={styles.statusBox}>
            <div className={styles.statusRow}>
              <span>Status:</span>
              <strong style={{ color: completed ? '#10b981' : '#f59e0b' }}>
                {completed ? '🟢 Network Connected & Validated' : '🟡 Offline - Awaiting Configuration'}
              </strong>
            </div>
            {completed && (
              <div className={styles.flowLabel}>
                🌊 <em>Feedforward signals are flowing smoothly from sensors to decisions!</em>
              </div>
            )}
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Verify Architecture
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Connections 🔄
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
            **Neural Network Layers** organize computational neurons sequentially.
            By stacking Input nodes (receiving telemetry), Hidden layers (extracting features via weighted formulas), and Output layers (issuing decisions), AI structures compute high-dimensional classifications from simple numbers.
          </p>
        </div>
      </footer>
    </div>
  );
}
