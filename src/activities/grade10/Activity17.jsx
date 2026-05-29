import React, { useState } from 'react';
import config from './Activity17.config.json';
import styles from './Activity17.module.css';

export default function Activity17() {
  const [selectedFeature, setSelectedFeature] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const candidates = [
    { id: "A101", years: 5, zip: "90210 (Affluent)", score: "88%", decision: "🟢 Approved" },
    { id: "A102", years: 3, zip: "90210 (Affluent)", score: "82%", decision: "🟢 Approved" },
    { id: "A103", years: 5, zip: "10001 (Mixed)", score: "45%", decision: "❌ Rejected" },
    { id: "A104", years: 6, zip: "10001 (Mixed)", score: "48%", decision: "❌ Rejected" }
  ];

  const handleVerify = () => {
    if (selectedFeature === 'zip') {
      setFeedback('🎉 Bias audit successful! You identified [Zipcode Code] as the bias proxy. In AI modeling, Zipcode coordinates can act as indirect proxies for ethnicity or class demographics, leading to systemic redlining bias if left unmitigated.');
      setCompleted(true);
    } else {
      setFeedback('❌ Classification mismatch. Look at Candidate A101 and A103: both have 5 years of programming experience, yet their score and approval differ drastically. What variable is driving this bias?');
    }
  };

  const resetActivity = () => {
    setSelectedFeature('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>⚖️ Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Candidate data table */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📊 Model Evaluation Dataset</h2>
          <p className={styles.panelSubtitle}>Evaluate candidates sorted by the algorithmic screener:</p>

          <div className={styles.tableScroll}>
            <table className={styles.candidateTable}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Coding Years</th>
                  <th>Zipcode Category</th>
                  <th>AI Score</th>
                  <th>Decision</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((c, idx) => (
                  <tr key={idx}>
                    <td><code>{c.id}</code></td>
                    <td>{c.years}</td>
                    <td style={{ color: c.zip.includes('90210') ? '#fbbf24' : '#60a5fa' }}>{c.zip}</td>
                    <td><strong>{c.score}</strong></td>
                    <td>{c.decision}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel: Audit Controls */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🔍 Auditing Dashboard</h2>
          <p className={styles.panelSubtitle}>Select the feature that introduces geographic proxy bias:</p>

          <div className={styles.quizBox}>
            <div className={styles.options}>
              <label className={styles.optLabel}>
                <input
                  type="radio"
                  name="feature"
                  value="years"
                  checked={selectedFeature === 'years'}
                  onChange={() => setSelectedFeature('years')}
                  disabled={completed}
                />
                <span>Programming Years (Coding experience)</span>
              </label>

              <label className={styles.optLabel}>
                <input
                  type="radio"
                  name="feature"
                  value="zip"
                  checked={selectedFeature === 'zip'}
                  onChange={() => setSelectedFeature('zip')}
                  disabled={completed}
                />
                <span>Zipcode Code (Geographic proxy)</span>
              </label>

              <label className={styles.optLabel}>
                <input
                  type="radio"
                  name="feature"
                  value="id"
                  checked={selectedFeature === 'id'}
                  onChange={() => setSelectedFeature('id')}
                  disabled={completed}
                />
                <span>Candidate ID (Unique tracking code)</span>
              </label>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify} disabled={!selectedFeature}>
                🔬 Submit Bias Audit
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
            **Geographic Proxy Bias** happens when AI systems learn historical demographic inequalities from seemingly neutral variables (like zipcodes or names).
            Auditing datasets for parity ensures algorithms base predictions on relevant merits, not socio-economic profiles.
          </p>
        </div>
      </footer>
    </div>
  );
}
