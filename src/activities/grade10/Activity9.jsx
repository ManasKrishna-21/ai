import React, { useState } from 'react';
import config from './Activity9.config.json';
import styles from './Activity9.module.css';

export default function Activity9() {
  const [equationResult, setEquationResult] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleVerify = () => {
    if (equationResult === 'queen') {
      setFeedback('🎉 Semantic vector equation matches! Subtracting the vector profile of [Man] from [King] removes gender indicators leaving [Royalty]. Adding [Woman] shifts coordinates to [Queen]. Embedding spaces preserve functional analogies as simple vector arithmetic!');
      setCompleted(true);
    } else {
      setFeedback('❌ Embedding coordinates mismatch. Let\'s review: King is to Man as Queen is to Woman. Apply the subtraction and additions to find the target royal word.');
    }
  };

  const resetActivity = () => {
    setEquationResult('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📊 Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Embedding Scatter Plot */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📡 Word Vector Coordinate Plot</h2>
          <p className={styles.panelSubtitle}>Visualizing spatial word associations in 2D space:</p>

          <div className={styles.plotContainer}>
            <svg className={styles.svgPlot} viewBox="0 0 220 220">
              {/* Grid Lines */}
              <line x1="20" y1="200" x2="200" y2="200" stroke="#4b5563" strokeWidth="1" />
              <line x1="20" y1="20" x2="20" y2="200" stroke="#4b5563" strokeWidth="1" />

              {/* Data points */}
              {/* Man (50, 160) */}
              <circle cx="50" cy="160" r="5" fill="#3b82f6" />
              <text x="35" y="150" fill="white" fontSize="9" fontFamily="monospace">Man (2, 2)</text>

              {/* Woman (50, 70) */}
              <circle cx="50" cy="70" r="5" fill="#3b82f6" />
              <text x="30" y="60" fill="white" fontSize="9" fontFamily="monospace">Woman (2, 6)</text>

              {/* King (160, 160) */}
              <circle cx="160" cy="160" r="5" fill="#fbbf24" />
              <text x="145" y="150" fill="white" fontSize="9" fontFamily="monospace">King (7, 2)</text>

              {/* Queen (160, 70) */}
              <circle cx="160" cy="70" r="5" fill="#10b981" />
              <text x="145" y="60" fill="white" fontSize="9" fontFamily="monospace">Queen (7, 6)</text>

              {/* Vector shifts arrows */}
              {/* Man -> Woman */}
              <path d="M 50 160 L 50 78" fill="none" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow)" strokeDasharray="3" />
              {/* King -> Queen */}
              <path d="M 160 160 L 160 78" fill="none" stroke="#60a5fa" strokeWidth="2" strokeDasharray="3" className={completed ? styles.activeArrow : ''} />

              {/* Arrowhead definition */}
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#60a5fa" />
                </marker>
              </defs>
            </svg>
          </div>
        </div>

        {/* Right Panel: Word Equation quiz */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Vector Semantic Algebra</h2>
          <p className={styles.panelSubtitle}>Evaluate the following embedding translation:</p>

          <div className={styles.equationBox}>
            <div className={styles.tokenEq}>
              <span className={styles.token}>King</span>
              <span className={styles.operator}>−</span>
              <span className={styles.token}>Man</span>
              <span className={styles.operator}>+</span>
              <span className={styles.token}>Woman</span>
              <span className={styles.operator}>=</span>
              <select
                value={equationResult}
                onChange={(e) => setEquationResult(e.target.value)}
                className={styles.selectResult}
                disabled={completed}
              >
                <option value="">-- Choose Word --</option>
                <option value="prince">Prince</option>
                <option value="queen">Queen</option>
                <option value="princess">Princess</option>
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
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Verify Vector Translation
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Equation 🔄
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
            **Word Embeddings** map language tokens into high-dimensional geometric spaces.
            By positioning similar concepts closer together (high cosine similarity), models translate semantic meaning into simple vectors, allowing equations like subtraction and addition to compute analogies.
          </p>
        </div>
      </footer>
    </div>
  );
}
