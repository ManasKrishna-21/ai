import React, { useState } from 'react';
import config from './Activity13.config.json';
import styles from './Activity13.module.css';

const POINTS = [
  { x: 1, y: 2 },
  { x: 2, y: 4 },
  { x: 3, y: 5 }
];

export default function Activity13() {
  const [slope, setSlope] = useState(1.0);
  const [intercept, setIntercept] = useState(0.0);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  // Compute predictions and errors
  const calculations = POINTS.map(pt => {
    const predY = slope * pt.x + intercept;
    const err = predY - pt.y;
    const sqErr = Math.pow(err, 2);
    return { ...pt, predY, err, sqErr };
  });

  const mse = calculations.reduce((acc, curr) => acc + curr.sqErr, 0) / POINTS.length;

  const verifyFit = () => {
    if (mse < 0.25) {
      setFeedback(`🎉 Superb fit! Your Mean Squared Error (MSE) is ${mse.toFixed(3)}, which is below the 0.25 threshold. You've optimized the regression line!`);
      setCompleted(true);
    } else {
      setFeedback(`❌ Keep optimizing! Current MSE is ${mse.toFixed(3)}. Try adjusting the slope and intercept so the line runs closer to all points.`);
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setSlope(1.0);
    setIntercept(0.0);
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
        {/* Left: Regression Plot */}
        <div className={styles.panel}>
          <div className={styles.visualizerHeader}>
            <h2 className={styles.panelTitle}>📉 Fit Optimizer Plot</h2>
            <span className={styles.mseIndicator}>
              MSE: <strong className={mse < 0.25 ? styles.mseGood : styles.msePoor}>{mse.toFixed(3)}</strong>
            </span>
          </div>

          <div className={styles.chartContainer}>
            <svg viewBox="0 0 300 300" className={styles.svgChart}>
              {/* Axes */}
              <line x1="40" y1="260" x2="280" y2="260" stroke="var(--border-color)" strokeWidth="2" />
              <line x1="40" y1="20" x2="40" y2="260" stroke="var(--border-color)" strokeWidth="2" />

              {/* Grid / X-Y Markings */}
              {[1, 2, 3, 4, 5, 6].map(val => {
                const pos = 40 + (val * 40);
                const yPos = 260 - (val * 40);
                return (
                  <g key={val}>
                    {/* X labels */}
                    <line x1={pos} y1="260" x2={pos} y2="265" stroke="var(--border-color)" />
                    <text x={pos} y="280" fill="var(--text-secondary)" fontSize="10" textAnchor="middle">{val}</text>
                    {/* Y labels */}
                    <line x1="35" y1={yPos} x2="40" y2={yPos} stroke="var(--border-color)" />
                    <text x="20" y={yPos + 4} fill="var(--text-secondary)" fontSize="10" textAnchor="middle">{val}</text>

                  </g>
                );
              })}

              {/* Residual Vertical Lines (vertical distance from point to line) */}
              {calculations.map((pt, idx) => {
                const px = 40 + (pt.x * 40);
                const py = 260 - (pt.y * 40);
                const lineY = 260 - (pt.predY * 40);
                return (
                  <line
                    key={idx}
                    x1={px}
                    y1={py}
                    x2={px}
                    y2={lineY}
                    stroke="#ef4444"
                    strokeWidth="1.5"
                    strokeDasharray="2 2"
                  />
                );
              })}

              {/* Plotted Linear Regression Line */}
              {/* y = slope * x + intercept */}
              {/* compute y at x=0.5 and x=5.5 */}
              {(() => {
                const xStart = 0.5;
                const yStart = slope * xStart + intercept;
                const xEnd = 5.5;
                const yEnd = slope * xEnd + intercept;

                return (
                  <line
                    x1={40 + (xStart * 40)}
                    y1={260 - (yStart * 40)}
                    x2={40 + (xEnd * 40)}
                    y2={260 - (yEnd * 40)}
                    stroke="#3b82f6"
                    strokeWidth="3"
                  />
                );
              })()}

              {/* Plotted Points */}
              {POINTS.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={40 + (pt.x * 40)}
                  cy={260 - (pt.y * 40)}
                  r="7"
                  fill="#10b981"
                  stroke="#18181b"
                  strokeWidth="1.5"
                />
              ))}
            </svg>
          </div>

          <div className={styles.equationCard}>
            <p>Equation: <strong>y = {slope.toFixed(2)}x + {intercept.toFixed(2)}</strong></p>
          </div>
        </div>

        {/* Right: Parameter Sliders & Verification */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎛️ Optimization Controls</h2>
          <p className={styles.panelSubtitle}>Adjust slope and intercept to minimize the squared residuals:</p>

          <div className={styles.slidersContainer}>
            <div className={styles.sliderGroup}>
              <div className={styles.sliderHeader}>
                <span>📐 Slope (m): <strong>{slope.toFixed(2)}</strong></span>
                <span className={styles.rangeLimit}>[0.50 to 2.50]</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.05"
                value={slope}
                onChange={(e) => setSlope(parseFloat(e.target.value))}
                className={styles.slider}
                disabled={completed}
              />
            </div>

            <div className={styles.sliderGroup}>
              <div className={styles.sliderHeader}>
                <span>📍 Y-Intercept (c): <strong>{intercept.toFixed(2)}</strong></span>
                <span className={styles.rangeLimit}>[-1.00 to 2.00]</span>
              </div>
              <input
                type="range"
                min="-1"
                max="2"
                step="0.05"
                value={intercept}
                onChange={(e) => setIntercept(parseFloat(e.target.value))}
                className={styles.slider}
                disabled={completed}
              />
            </div>
          </div>

          <div className={styles.residualsStats}>
            <h4>📊 Residual Analysis:</h4>
            {calculations.map((pt, idx) => (
              <div key={idx} className={styles.residualRow}>
                <span>Point ({pt.x}, {pt.y}):</span>
                <span>Pred Y: {pt.predY.toFixed(2)}</span>
                <span>Sq Error: {pt.sqErr.toFixed(3)}</span>
              </div>
            ))}
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={verifyFit}>
                🔍 Verify Best Fit Line
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Sliders 🔄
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
            **Linear Regression** plots a straight trendline ($y = mx + c$) matching continuous data trends.
            To find the optimal values for $m$ (slope) and $c$ (intercept), models measure **Mean Squared Error (MSE)**: the average of the squared vertical distances (residuals) from each point to the line.
            Training a model is simply the process of adjusting these weights to **minimize** this loss function!
          </p>
        </div>
      </footer>
    </div>
  );
}
