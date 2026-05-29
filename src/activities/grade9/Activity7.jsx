import React, { useState } from 'react';
import config from './Activity7.config.json';
import styles from './Activity7.module.css';

const SCENARIOS = [
  { id: 'success', text: '1. The client retrieves the living room temperature successfully from the telemetry database.', correct: '200' },
  { id: 'bad_request', text: '2. The client sends a POST command with broken JSON brackets, causing parser failures.', correct: '400' },
  { id: 'not_found', text: '3. The client requests a URL endpoint path that is misspelled or does not exist.', correct: '404' },
  { id: 'server_error', text: '4. The server database database driver encounters a null pointer crash and goes offline.', correct: '500' }
];

export default function Activity7() {
  const [answers, setAnswers] = useState({
    success: '',
    bad_request: '',
    not_found: '',
    server_error: ''
  });
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleSelect = (id, value) => {
    if (completed) return;
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleVerify = () => {
    let allOk = true;
    for (const s of SCENARIOS) {
      if (answers[s.id] !== s.correct) {
        allOk = false;
      }
    }

    if (allOk) {
      setFeedback('🎉 Outstanding classification! You matched all status codes. 200 signals success, 400 signals client request syntax issues, 404 represents missing resources, and 500 flags internal server errors. These codes help developers debug APIs quickly!');
      setCompleted(true);
    } else {
      setFeedback('❌ Misalignment detected. Remember: 2xx represents success; 4xx represents client-side mistakes; 5xx represents server-side crashes.');
    }
  };

  const resetActivity = () => {
    setAnswers({ success: '', bad_request: '', not_found: '', server_error: '' });
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🌐 Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Scenarios */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 API Incident Scenarios</h2>
          <p className={styles.panelSubtitle}>Match each web transaction to its correct HTTP status code:</p>

          <div className={styles.scenariosList}>
            {SCENARIOS.map(item => (
              <div key={item.id} className={styles.scenarioCard}>
                <p className={styles.scenarioText}>{item.text}</p>
                <select
                  value={answers[item.id]}
                  onChange={(e) => handleSelect(item.id, e.target.value)}
                  className={styles.statusSelect}
                  disabled={completed}
                >
                  <option value="">-- Choose Status Code --</option>
                  <option value="200">200 OK (Success)</option>
                  <option value="400">400 Bad Request (Client Syntax Error)</option>
                  <option value="404">404 Not Found (Missing Path)</option>
                  <option value="500">500 Internal Server Error (Server Crash)</option>
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Diagnosis panel */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📊 Status Family Breakdown</h2>
          <p className={styles.panelSubtitle}>Standard HTTP response classification families:</p>

          <div className={styles.familyGrid}>
            <div className={styles.familyCardGreen}>
              <h4>🟢 2xx Family (Success)</h4>
              <p>Requested action succeeded (e.g. 200 OK, 201 Created).</p>
            </div>
            <div className={styles.familyCardBlue}>
              <h4>🔵 3xx Family (Redirection)</h4>
              <p>Additional action needed by client (e.g. 301 Moved Permanently).</p>
            </div>
            <div className={styles.familyCardOrange}>
              <h4>🟡 4xx Family (Client Errors)</h4>
              <p>Request contains bad syntax or targets invalid paths (e.g. 400, 404).</p>
            </div>
            <div className={styles.familyCardRed}>
              <h4>🔴 5xx Family (Server Errors)</h4>
              <p>Server failed to fulfill a valid request due to crash bugs (e.g. 500).</p>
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
                🔬 Verify Incident Diagnosis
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
            **HTTP Status Codes** are standard 3-digit numerical responses sent by servers to summarize transaction health.
            By dividing codes into families (200s, 300s, 400s, 500s), client applications can automatically handle exceptions, log bugs, and retry connections dynamically.
          </p>
        </div>
      </footer>
    </div>
  );
}
