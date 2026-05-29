import React, { useState } from 'react';
import config from './Activity11.config.json';
import styles from './Activity11.module.css';

const POINTS = [
  { x: 5, y: 5.5, label: 'Lime (Green)', color: '#10b981', type: 'green' },
  { x: 4, y: 5, label: 'Apple (Red)', color: '#ef4444', type: 'red' },
  { x: 5, y: 4, label: 'Apple (Red)', color: '#ef4444', type: 'red' },
  { x: 4, y: 4, label: 'Apple (Red)', color: '#ef4444', type: 'red' },
  { x: 6, y: 4, label: 'Apple (Red)', color: '#ef4444', type: 'red' },
  { x: 7, y: 7, label: 'Lime (Green)', color: '#10b981', type: 'green' },
  { x: 6, y: 7, label: 'Lime (Green)', color: '#10b981', type: 'green' }
];

const QUERY = { x: 5, y: 5 };

export default function Activity11() {
  const [kValue, setKValue] = useState(1);
  const [ansK1, setAnsK1] = useState('');
  const [ansK5, setAnsK5] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  // Compute Euclidean distances
  const pointsWithDist = POINTS.map(pt => {
    const dist = Math.sqrt(Math.pow(pt.x - QUERY.x, 2) + Math.pow(pt.y - QUERY.y, 2));
    return { ...pt, dist };
  }).sort((a, b) => a.dist - b.dist);

  // Find nearest K
  const nearestKPoints = pointsWithDist.slice(0, kValue);
  const redCount = nearestKPoints.filter(p => p.type === 'red').length;
  const greenCount = nearestKPoints.filter(p => p.type === 'green').length;
  const predictedClass = redCount > greenCount ? 'Apple (Red)' : 'Lime (Green)';

  const checkAnswers = () => {
    if (ansK1 === 'green' && ansK5 === 'red') {
      setFeedback('🎉 Outstanding! You understood how K=1 matches the single noisy green neighbor, whereas K=5 corrects this using majority voting to predict Red!');
      setCompleted(true);
    } else {
      setFeedback('❌ Some selections are incorrect. Check the closest points highlighted on the grid for K=1 and K=5!');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setKValue(1);
    setAnsK1('');
    setAnsK5('');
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

      <div className={styles.mainGrid}>
        {/* Left: Interactive Grid */}
        <div className={styles.panel}>
          <div className={styles.visualizerHeader}>
            <h2 className={styles.panelTitle}>📐 KNN Neighborhood Grid</h2>
            <div className={styles.kControls}>
              <span>Set K:</span>
              {[1, 3, 5].map(val => (
                <button
                  key={val}
                  onClick={() => setKValue(val)}
                  className={`${styles.kBtn} ${kValue === val ? styles.kBtnActive : ''}`}
                >
                  K = {val}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.gridContainer}>
            <svg viewBox="0 0 350 350" className={styles.gridSvg}>
              {/* Grid lines */}
              {Array.from({ length: 9 }).map((_, i) => {
                const coord = i + 1;
                const pos = 35 + (coord * 30);
                return (
                  <g key={coord}>
                    <line x1="35" y1={pos} x2="305" y2={pos} stroke="rgba(255,255,255,0.05)" />
                    <line x1={pos} y1="35" x2={pos} y2="305" stroke="rgba(255,255,255,0.05)" />
                    <text x={pos} y="325" fill="var(--text-secondary)" fontSize="10" textAnchor="middle">{coord}</text>
                    <text x="20" y={pos + 4} fill="var(--text-secondary)" fontSize="10" textAnchor="middle">{10 - coord}</text>
                  </g>
                );
              })}

              {/* Draw distance radii rings for K */}
              {nearestKPoints.length > 0 && (
                <circle
                  cx={35 + (QUERY.x * 30)}
                  cy={335 - (QUERY.y * 30)}
                  r={nearestKPoints[nearestKPoints.length - 1].dist * 30}
                  fill="rgba(234, 179, 8, 0.04)"
                  stroke="rgba(234, 179, 8, 0.2)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              )}

              {/* Draw connections to nearest points */}
              {nearestKPoints.map((pt, idx) => {
                const qx = 35 + (QUERY.x * 30);
                const qy = 335 - (QUERY.y * 30);
                const px = 35 + (pt.x * 30);
                const py = 335 - (pt.y * 30);
                return (
                  <line
                    key={idx}
                    x1={qx}
                    y1={qy}
                    x2={px}
                    y2={py}
                    stroke="#eab308"
                    strokeWidth="1.5"
                    strokeDasharray="2 2"
                  />
                );
              })}

              {/* Draw Points */}
              {pointsWithDist.map((pt, idx) => {
                const px = 35 + (pt.x * 30);
                const py = 335 - (pt.y * 30);
                const isNearest = nearestKPoints.some(np => np.x === pt.x && np.y === pt.y);

                return (
                  <g key={idx}>
                    <circle
                      cx={px}
                      cy={py}
                      r={isNearest ? "9" : "7"}
                      fill={pt.color}
                      stroke={isNearest ? "#eab308" : "#18181b"}
                      strokeWidth={isNearest ? "2.5" : "1.5"}
                    />
                    {isNearest && (
                      <circle
                        cx={px}
                        cy={py}
                        r="14"
                        fill="none"
                        stroke={pt.color}
                        strokeWidth="1"
                        opacity="0.5"
                      />
                    )}
                  </g>
                );
              })}

              {/* Query Point */}
              <circle
                cx={35 + (QUERY.x * 30)}
                cy={335 - (QUERY.y * 30)}
                r="9"
                fill="#eab308"
                stroke="#18181b"
                strokeWidth="2"
              />
              <text
                x={35 + (QUERY.x * 30)}
                y={335 - (QUERY.y * 30) - 15}
                fill="#eab308"
                fontSize="10"
                fontWeight="bold"
                textAnchor="middle"
              >
                Query (5,5)
              </text>
            </svg>
          </div>

          <div className={styles.votingCard}>
            <h4>🗳️ K = {kValue} Majority Votes:</h4>
            <div className={styles.votesRow}>
              <span className={styles.voteRed}>🍎 Red (Apple): {redCount}</span>
              <span className={styles.voteGreen}>🍏 Green (Lime): {greenCount}</span>
            </div>
            <p>Prediction: <strong>{predictedClass}</strong></p>
          </div>
        </div>

        {/* Right: Quiz */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>❓ KNN Classification Quiz</h2>
          <p className={styles.panelSubtitle}>Answer the questions based on your grid observations:</p>

          <div className={styles.quizBlock}>
            <div className={styles.questionCard}>
              <p><strong>1. What does the model classify Query (5,5) as when K = 1?</strong></p>
              <div className={styles.btnOptions}>
                <button
                  onClick={() => setAnsK1('red')}
                  className={`${styles.quizOption} ${ansK1 === 'red' ? styles.activeQuizOption : ''}`}
                >
                  🍎 Apple (Red)
                </button>
                <button
                  onClick={() => setAnsK1('green')}
                  className={`${styles.quizOption} ${ansK1 === 'green' ? styles.activeQuizOption : ''}`}
                >
                  🍏 Lime (Green)
                </button>
              </div>
            </div>

            <div className={styles.questionCard}>
              <p><strong>2. What does the model classify Query (5,5) as when K = 5?</strong></p>
              <div className={styles.btnOptions}>
                <button
                  onClick={() => setAnsK5('red')}
                  className={`${styles.quizOption} ${ansK5 === 'red' ? styles.activeQuizOption : ''}`}
                >
                  🍎 Apple (Red)
                </button>
                <button
                  onClick={() => setAnsK5('green')}
                  className={`${styles.quizOption} ${ansK5 === 'green' ? styles.activeQuizOption : ''}`}
                >
                  🍏 Lime (Green)
                </button>
              </div>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnSubmit} onClick={checkAnswers}>
                Verify Classification 🔍
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset 🔄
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
            **K-Nearest Neighbors (KNN)** is a classification algorithm that determines an unknown point's label by taking a majority vote of its $K$ closest neighbors.
            A low $K$ (like $K=1$) makes the model sensitive to **noisy data outliers**.
            Increasing $K$ (like $K=5$) smooths the classification boundary by incorporating surrounding density votes!
          </p>
        </div>
      </footer>
    </div>
  );
}
