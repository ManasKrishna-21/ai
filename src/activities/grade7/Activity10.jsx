import React, { useState } from 'react';
import config from './Activity10.config.json';
import styles from './Activity10.module.css';

const DATA_POINTS = [
  { studyHours: 1, score: 55 },
  { studyHours: 2, score: 62 },
  { studyHours: 3, score: 60 },
  { studyHours: 4, score: 72 },
  { studyHours: 5, score: 70 },
  { studyHours: 6, score: 82 },
  { studyHours: 7, score: 85 },
  { studyHours: 8, score: 95 }
];

export default function Activity10() {
  const [showTrendline, setShowTrendline] = useState(false);
  const [correlationType, setCorrelationType] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const checkAnswers = () => {
    if (!showTrendline) {
      setFeedback('⚠️ Please toggle the trendline first to visualize the general direction of the data points.');
      return;
    }

    if (correlationType === 'positive') {
      setFeedback('🎉 Correct! As Study Hours increase, the Exam Score also increases, which forms a Positive Correlation trendline!');
      setCompleted(true);
    } else {
      setFeedback('❌ Try again. Notice that the trendline slopes upwards from left to right.');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setShowTrendline(false);
    setCorrelationType('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📊 Grade 7 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Scatter Plot Graph */}
        <div className={styles.panel}>
          <div className={styles.visualizerHeader}>
            <h2 className={styles.panelTitle}>📈 Hours vs. Exam Scores Plot</h2>
            <button
              onClick={() => setShowTrendline(!showTrendline)}
              className={`${styles.trendBtn} ${showTrendline ? styles.trendBtnActive : ''}`}
            >
              {showTrendline ? '🕶️ Hide Trendline' : '📐 Show Trendline'}
            </button>
          </div>

          <div className={styles.chartArea}>
            <svg viewBox="0 0 400 300" className={styles.svgChart}>
              {/* Axes */}
              <line x1="50" y1="250" x2="370" y2="250" stroke="var(--border-color)" strokeWidth="2" />
              <line x1="50" y1="30" x2="50" y2="250" stroke="var(--border-color)" strokeWidth="2" />

              {/* Gridlines & Markings */}
              {[40, 60, 80, 100].map(val => {
                const yPos = 250 - ((val - 30) * 2.5);
                return (
                  <g key={val}>
                    <line x1="50" y1={yPos} x2="370" y2={yPos} stroke="rgba(255,255,255,0.05)" />
                    <line x1="45" y1={yPos} x2="50" y2={yPos} stroke="var(--border-color)" />
                    <text x="20" y={yPos + 4} fill="var(--text-secondary)" fontSize="10">{val}%</text>
                  </g>
                );
              })}

              {/* X markings (1 to 8 hours) */}
              {Array.from({ length: 8 }).map((_, i) => {
                const hrs = i + 1;
                const xPos = 50 + (hrs * 36);
                return (
                  <g key={hrs}>
                    <line x1={xPos} y1="250" x2={xPos} y2="255" stroke="var(--border-color)" />
                    <text x={xPos} y="270" fill="var(--text-secondary)" fontSize="10" textAnchor="middle">{hrs}h</text>
                  </g>
                );
              })}

              {/* Axis labels */}
              <text x="210" y="290" fill="var(--text-primary)" fontSize="11" fontWeight="600" textAnchor="middle">Study Hours (X-Axis)</text>
              <text x="15" y="140" fill="var(--text-primary)" fontSize="11" fontWeight="600" transform="rotate(-90 15 140)" textAnchor="middle">Exam Score % (Y-Axis)</text>

              {/* Scatter Points */}
              {DATA_POINTS.map((pt, idx) => {
                const cx = 50 + (pt.studyHours * 36);
                const cy = 250 - ((pt.score - 30) * 2.5);
                return (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="6"
                    fill="#10b981"
                    stroke="#18181b"
                    strokeWidth="1.5"
                    className={styles.dotHover}
                    title={`Study: ${pt.studyHours}h, Score: ${pt.score}%`}
                  />
                );
              })}

              {/* Trendline */}
              {showTrendline && (
                <line
                  x1="86"  // x at 1 hr
                  y1="200" // approximate y at 50%
                  x2="338" // x at 8 hr
                  y2="75"  // approximate y at 100%
                  stroke="#ef4444"
                  strokeWidth="3"
                  strokeDasharray="4 4"
                  className={styles.trendlineAnim}
                />
              )}
            </svg>
          </div>
        </div>

        {/* Right Panel: Multiple Choice Question */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>❓ Correlation Analysis</h2>
          <p className={styles.panelSubtitle}>Based on the scatter plot and trendline, select the correct type of correlation:</p>

          <div className={styles.quizOptions}>
            <button
              onClick={() => setCorrelationType('positive')}
              className={`${styles.optionCard} ${correlationType === 'positive' ? styles.activeOption : ''}`}
            >
              <h4>📈 Positive Correlation</h4>
              <p>As Study Hours go UP, the Exam Score goes UP. The dots slope upwards.</p>
            </button>

            <button
              onClick={() => setCorrelationType('negative')}
              className={`${styles.optionCard} ${correlationType === 'negative' ? styles.activeOption : ''}`}
            >
              <h4>📉 Negative Correlation</h4>
              <p>As Study Hours go UP, the Exam Score goes DOWN. The dots slope downwards.</p>
            </button>

            <button
              onClick={() => setCorrelationType('no')}
              className={`${styles.optionCard} ${correlationType === 'no' ? styles.activeOption : ''}`}
            >
              <h4>⚪ No/Neutral Correlation</h4>
              <p>The points are scattered randomly with no visible directional slope.</p>
            </button>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerifySubmit} onClick={checkAnswers}>
                Verify Prediction 🔍
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Activity 🔄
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
            A **Scatter Plot** is a vital tool for examining the relationship between two variables.
            If one variable increases as the other increases, it is a **positive correlation**.
            If one variable decreases as the other increases, it is a **negative correlation**.
            A **trendline** (or line of best fit) is a straight line drawn through the center of the points that represents the average relationship, forming the visual baseline of **linear regression** algorithms!
          </p>
        </div>
      </footer>
    </div>
  );
}
