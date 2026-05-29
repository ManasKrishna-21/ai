import React, { useState } from 'react';
import config from './Activity17.config.json';
import styles from './Activity17.module.css';

const SCENARIOS = [
  {
    id: 1,
    title: '💬 Scenario A: Private Messaging App',
    text: 'A chat app scans your personal, private message transcripts without user consent to train a target ad recommendation model.',
    type: 'violation'
  },
  {
    id: 2,
    title: '🏥 Scenario B: Cancer Scan Research',
    text: 'A medical institute collects voluntarily donated scanner files, removes all name/identity headers, and trains an oncology classifier.',
    type: 'ethical'
  },
  {
    id: 3,
    title: '🔔 Scenario C: Neighborhood Camera Network',
    text: 'A security camera company uploads face recordings of random pedestrians walking down the public sidewalk to public search engines without warning.',
    type: 'violation'
  }
];

export default function Activity17() {
  const [decisions, setDecisions] = useState({}); // { scenarioId: 'ethical' | 'violation' }
  const [mitigationMatch, setMitigationMatch] = useState(''); // '' | 'audit' | 'encryption'
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const makeDecision = (id, choice) => {
    setDecisions(prev => ({ ...prev, [id]: choice }));
  };

  const checkEthics = () => {
    const totalSelected = Object.keys(decisions).length;
    if (totalSelected < 3) {
      setFeedback('⚠️ Please classify all three business scenarios first!');
      return;
    }

    const hasViolations = SCENARIOS.every(sc => decisions[sc.id] === sc.type);
    if (!hasViolations) {
      setFeedback('❌ Some classifications are incorrect. Remember: using private data without consent or warning is always a violation!');
      return;
    }

    if (mitigationMatch !== 'audit') {
      setFeedback('❌ Incorrect mitigation. Splitting or balancing biased coordinates is resolved by auditing and balancing samples.');
      return;
    }

    setFeedback('🎉 Outstanding! You successfully classified the ethical use cases and identified the correct risk mitigations!');
    setCompleted(true);
  };

  const resetActivity = () => {
    setDecisions({});
    setMitigationMatch('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>⚖️ Grade 7 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Case Studies Classifier */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 AI Case Study Board</h2>
          <p className={styles.panelSubtitle}>Evaluate the data collection practices of these three companies:</p>

          <div className={styles.scenariosList}>
            {SCENARIOS.map(sc => (
              <div key={sc.id} className={styles.scenarioCard}>
                <h4>{sc.title}</h4>
                <p>{sc.text}</p>
                <div className={styles.decisionBtns}>
                  <button
                    onClick={() => makeDecision(sc.id, 'ethical')}
                    className={`${styles.decisionBtn} ${decisions[sc.id] === 'ethical' ? styles.ethicalBtnActive : ''}`}
                    disabled={completed}
                  >
                    🟢 Ethical Practice
                  </button>
                  <button
                    onClick={() => makeDecision(sc.id, 'violation')}
                    className={`${styles.decisionBtn} ${decisions[sc.id] === 'violation' ? styles.violationBtnActive : ''}`}
                    disabled={completed}
                  >
                    🔴 Privacy Violation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Mitigation matching */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🛡️ Risk Mitigation Challenge</h2>
          <p className={styles.panelSubtitle}>Match the ethical issue to the correct engineering solution:</p>

          <div className={styles.mitigationCard}>
            <div className={styles.riskHeader}>⚠️ Ethical Risk:</div>
            <p className={styles.riskDescription}>
              "An AI system trained to predict bank loan approval rates regularly rejects applications from specific zip codes because the training set lacked diverse historical records from those neighborhoods."
            </p>

            <label className={styles.mitigationLabel}>What is the best mitigation strategy?</label>
            <div className={styles.mitigationOptions}>
              <button
                onClick={() => setMitigationMatch('encryption')}
                className={`${styles.mitigOption} ${mitigationMatch === 'encryption' ? styles.mitigActive : ''}`}
                disabled={completed}
              >
                🔒 Data Encryption
                <span className={styles.mitigDesc}>Encrypt all database drives (solves leakages, not bias).</span>
              </button>

              <button
                onClick={() => setMitigationMatch('audit')}
                className={`${styles.mitigOption} ${mitigationMatch === 'audit' ? styles.mitigActive : ''}`}
                disabled={completed}
              >
                ⚖️ Dataset Auditing & Balancing
                <span className={styles.mitigDesc}>Audit feature inputs and collect diverse representative profiles from underrepresented areas.</span>
              </button>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={checkEthics}>
                ⚖️ Submit Ethics Audit
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Board 🔄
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
            **AI Ethics & Privacy** governs how data is handled.
            Models are trained on real-world datasets, which can leak personal secrets if not **anonymized** properly, or propagate historical human prejudices (biases).
            Responsible AI developers enforce **informed user consent**, remove tracking keys, and audit models to verify fairness and transparency before shipping!
          </p>
        </div>
      </footer>
    </div>
  );
}
