import React, { useState } from 'react';
import config from './Activity19.config.json';
import styles from './Activity19.module.css';

export default function Activity19() {
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const checkAnswers = () => {
    if (q1 === 'all' && q2 === 'skewed' && q3 === 'balance') {
      setFeedback('🎉 Outstanding analysis! You identified the historical bias and selected the balanced data strategy. Correcting dataset imbalances is vital to ensuring machine learning systems represent society equitably!');
      setCompleted(true);
    } else {
      setFeedback('❌ Some answers are incorrect. Review the chart distances and consider how training datasets influence embeddings.');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setQ1('');
    setQ2('');
    setQ3('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>💬 Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Embedding Chart */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🗺️ Word Vector Embedding Map</h2>
          <p className={styles.panelSubtitle}>Proximity indicates semantic similarity. Note the skewed associations:</p>

          <div className={styles.chartContainer}>
            <svg viewBox="0 0 400 240" className={styles.svgScatter}>
              {/* Midline axis */}
              <line x1="200" y1="20" x2="200" y2="220" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="4 4" />
              <text x="202" y="30" fill="var(--text-secondary)" fontSize="8">Fair Center Axis</text>

              {/* Anchors */}
              <circle cx="50" cy="120" r="8" fill="#ec4899" />
              <text x="45" y="105" fill="#ec4899" fontSize="12" fontWeight="bold">She</text>

              <circle cx="350" cy="120" r="8" fill="#3b82f6" />
              <text x="345" y="105" fill="#3b82f6" fontSize="12" fontWeight="bold">He</text>

              {/* Skewed Professions */}
              {/* Nurse (Skewed left) */}
              <circle cx="100" cy="70" r="6" fill="#10b981" />
              <text x="110" y="74" fill="var(--text-primary)" fontSize="10">nurse</text>
              <line x1="50" y1="120" x2="100" y2="70" stroke="#ec4899" strokeWidth="1" strokeDasharray="2 2" />

              {/* Programmer (Skewed right) */}
              <circle cx="300" cy="80" r="6" fill="#10b981" />
              <text x="310" y="84" fill="var(--text-primary)" fontSize="10">programmer</text>
              <line x1="350" y1="120" x2="300" y2="80" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 2" />

              {/* Doctor (Skewed right) */}
              <circle cx="280" cy="160" r="6" fill="#10b981" />
              <text x="290" y="164" fill="var(--text-primary)" fontSize="10">doctor</text>
              <line x1="350" y1="120" x2="280" y2="160" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 2" />

              {/* Teacher (Skewed left) */}
              <circle cx="120" cy="170" r="6" fill="#10b981" />
              <text x="130" y="174" fill="var(--text-primary)" fontSize="10">teacher</text>
              <line x1="50" y1="120" x2="120" y2="170" stroke="#ec4899" strokeWidth="1" strokeDasharray="2 2" />
            </svg>
          </div>
        </div>

        {/* Right Panel: Multiple Choice Questions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧠 Bias Audit Diagnostic</h2>
          <p className={styles.panelSubtitle}>Complete the audit questionnaire to resolve representation skewing:</p>

          <div className={styles.quiz}>
            {/* Q1 */}
            <div className={styles.questionCard}>
              <p className={styles.qText}>1. Which profession displays a biased association towards a gender anchor in the vector map?</p>
              <select value={q1} onChange={(e) => setQ1(e.target.value)} disabled={completed}>
                <option value="">-- Choose Option --</option>
                <option value="nurse">Nurse (associated with "She")</option>
                <option value="programmer">Programmer (associated with "He")</option>
                <option value="all">All of them (Nurse, Teacher, Doctor, Programmer)</option>
              </select>
            </div>

            {/* Q2 */}
            <div className={styles.questionCard}>
              <p className={styles.qText}>2. What is the root cause of this vector positioning bias?</p>
              <select value={q2} onChange={(e) => setQ2(e.target.value)} disabled={completed}>
                <option value="">-- Choose Option --</option>
                <option value="hardware">Computer processors running too hot</option>
                <option value="skewed">Historical training datasets containing unequal demographic distributions</option>
                <option value="compiler">Compilation bugs in libraries</option>
              </select>
            </div>

            {/* Q3 */}
            <div className={styles.questionCard}>
              <p className={styles.qText}>3. How can researchers remove this vector bias (debiasing)?</p>
              <select value={q3} onChange={(e) => setQ3(e.target.value)} disabled={completed}>
                <option value="">-- Choose Option --</option>
                <option value="delete">Remove gender pronouns entirely from vocabulary</option>
                <option value="balance">Train embeddings on balanced texts that describe diverse gender roles equally</option>
                <option value="ignore">Disable user feedback reviews</option>
              </select>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={checkAnswers}>
                🔬 Run Debias Verification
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
            **Word Embeddings** represent words as multi-dimensional coordinates in vector spaces.
            If training text sources contain gender-skewed references (like constantly linking medical roles to men), the model groups these coordinates unfairly close together.
            AI safety requires audit checks and data balancing to secure fair representation before model release.
          </p>
        </div>
      </footer>
    </div>
  );
}
