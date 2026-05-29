import React, { useState, useEffect } from 'react';
import config from './Activity6.config.json';
import styles from './Activity6.module.css';

export default function Activity6() {
  const [lrType, setLrType] = useState('just_right'); // low, just_right, high
  const [ballX, setBallX] = useState(-3.5);
  const [steps, setSteps] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    let timer;
    if (isAnimating && steps.length < 10) {
      timer = setTimeout(() => {
        const lastX = steps.length > 0 ? steps[steps.length - 1].x : -3.5;
        let nextX;

        // Gradient descent step: x_next = x - LR * gradient (where gradient of x^2 is 2x)
        if (lrType === 'low') {
          nextX = lastX - 0.05 * (2 * lastX);
        } else if (lrType === 'just_right') {
          nextX = lastX - 0.25 * (2 * lastX);
        } else {
          // high
          nextX = lastX - 0.95 * (2 * lastX);
        }

        const stepData = { x: nextX, y: nextX * nextX };
        setSteps(prev => [...prev, stepData]);
        setBallX(nextX);

        if (steps.length === 9) {
          setIsAnimating(false);
          // Evaluate outcome
          if (lrType === 'just_right' && Math.abs(nextX) < 0.1) {
            setFeedback('🎉 Optimization converged! A moderate learning rate (0.25) descends gradient steps smoothly to settle at the global cost minimum. The model converged in under 10 iterations!');
            setCompleted(true);
          } else if (lrType === 'low') {
            setFeedback('⚠️ Converging too slowly. A small learning rate (0.05) takes hundreds of epochs to reach the bottom. This crawls forward, wasting computer energy!');
          } else {
            setFeedback('⚠️ Divergence overshoot! A high learning rate (0.95) overshoots the minimum, bouncing back and forth with growing oscillations. The model exploded!');
          }
        }
      }, 300);
    }
    return () => clearTimeout(timer);
  }, [isAnimating, steps, lrType]);

  const handleRunDescent = () => {
    setBallX(-3.5);
    setSteps([{ x: -3.5, y: 12.25 }]);
    setIsAnimating(true);
    setFeedback('🚀 Running gradient step updates: x = x - learning_rate * (2 * x)...');
    setCompleted(false);
  };

  const resetActivity = () => {
    setBallX(-3.5);
    setSteps([]);
    setFeedback('');
    setCompleted(false);
    setIsAnimating(false);
  };

  // Convert points to SVG coords
  // Domain [-4, 4] -> X [10, 190]
  // Range [0, 16] -> Y [170, 20]
  const getCurvePath = () => {
    let pts = [];
    for (let x = -4; x <= 4; x += 0.2) {
      const sx = 100 + x * 22.5;
      const sy = 170 - (x * x / 16) * 140;
      pts.push(`${sx},${sy}`);
    }
    return `M ${pts.join(' L ')}`;
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📐 Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Graph visualization */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📈 Parabolic Loss Basin</h2>
            <div className={styles.presets}>
              <button onClick={() => setLrType('low')} className={`${styles.presetBtn} ${lrType === 'low' ? styles.presetBtnActive : ''}`} disabled={isAnimating || completed}>Tiny (0.05)</button>
              <button onClick={() => setLrType('just_right')} className={`${styles.presetBtn} ${lrType === 'just_right' ? styles.presetBtnActive : ''}`} disabled={isAnimating || completed}>Moderate (0.25)</button>
              <button onClick={() => setLrType('high')} className={`${styles.presetBtn} ${lrType === 'high' ? styles.presetBtnActive : ''}`} disabled={isAnimating || completed}>Huge (0.95)</button>
            </div>
          </div>

          <div className={styles.graphContainer}>
            <svg className={styles.svgCanvas} viewBox="0 0 200 200">
              {/* Grid lines */}
              <line x1="10" y1="170" x2="190" y2="170" stroke="#4b5563" strokeWidth="1" />
              <line x1="100" y1="10" x2="100" y2="190" stroke="#4b5563" strokeWidth="1" />

              {/* Parabolic Curve */}
              <path d={getCurvePath()} fill="none" stroke="#4b5563" strokeWidth="1.5" strokeDasharray="3" />

              {/* Optimization steps trail */}
              {steps.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={100 + pt.x * 22.5}
                  cy={170 - (pt.y / 16) * 140}
                  r="3.5"
                  fill="#fbbf24"
                  opacity={idx / steps.length}
                />
              ))}

              {/* Connecting lines between steps */}
              {steps.length > 1 && (
                <path
                  d={`M ${steps.map(pt => `${100 + pt.x * 22.5},${170 - (pt.y / 16) * 140}`).join(' L ')}`}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                />
              )}

              {/* Bouncing ball */}
              <circle
                cx={100 + ballX * 22.5}
                cy={170 - (ballX * ballX / 16) * 140}
                r="6.5"
                fill="#10b981"
              />
            </svg>
          </div>
        </div>

        {/* Right Panel: Optimization controls */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>⚙️ Learning Step Controls</h2>
          <p className={styles.panelSubtitle}>Configure the step multipliers and run the descent tracker:</p>

          <div className={styles.detailsCard}>
            {lrType === 'low' && (
              <div className={styles.lrDesc}>
                <h4>🟡 Too Low (0.05)</h4>
                <p>Steps are extremely conservative. Learning will be slow, requiring excessive training epochs and memory cycles to reach the global minimum.</p>
              </div>
            )}
            {lrType === 'just_right' && (
              <div className={styles.lrDesc}>
                <h4>🟢 Just Right (0.25)</h4>
                <p>Steps decrease proportionally to gradient slope, landing gracefully at the lowest cost coordinate with optimal efficiency.</p>
              </div>
            )}
            {lrType === 'high' && (
              <div className={styles.lrDesc}>
                <h4>🔴 Too High (0.95)</h4>
                <p>Steps overshoot the center basin due to excessive multipliers. The tracker bounces violently and diverges away from target coordinates.</p>
              </div>
            )}
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackInfo}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button
                className={styles.btnVerify}
                onClick={handleRunDescent}
                disabled={isAnimating}
              >
                {isAnimating ? '🚶 Descending Basin...' : '🔬 Run Gradient Descent'}
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Simulator 🔄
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
            **Learning Rates** define the step sizes taken toward local error minima.
            Setting correct hyperparameter learning rates balances training speeds:
            too small wastes compute time; too large results in divergence oscillations, while optimal learning rates reach target coefficients smoothly.
          </p>
        </div>
      </footer>
    </div>
  );
}
