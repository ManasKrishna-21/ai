import React, { useState, useEffect } from 'react';
import config from './Activity5.config.json';
import styles from './Activity5.module.css';

export default function Activity5() {
  const [epoch, setEpoch] = useState(0);
  const [loss, setLoss] = useState(1.45);
  const [accuracy, setAccuracy] = useState(38);
  const [isTraining, setIsTraining] = useState(false);
  const [history, setHistory] = useState([{ epoch: 0, loss: 1.45 }]);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    let timer;
    if (isTraining && epoch < 100) {
      timer = setTimeout(() => {
        const nextEpoch = epoch + 5;
        // Exponential decay model for loss
        const nextLoss = parseFloat((1.45 * Math.exp(-0.035 * nextEpoch)).toFixed(3));
        const nextAcc = Math.round(38 + (99 - 38) * (1 - Math.exp(-0.038 * nextEpoch)));

        setEpoch(nextEpoch);
        setLoss(nextLoss);
        setAccuracy(nextAcc);
        setHistory(prev => [...prev, { epoch: nextEpoch, loss: nextLoss }]);

        if (nextEpoch >= 100) {
          setIsTraining(false);
          if (nextLoss < 0.1) {
            setFeedback('🎉 Model trained successfully! Loss converged under 0.1, achieving 99% categorization accuracy. Backpropagation adjusted the weights to minimize cost derivatives!');
            setCompleted(true);
          }
        }
      }, 150);
    }
    return () => clearTimeout(timer);
  }, [isTraining, epoch]);

  const handleStartTraining = () => {
    if (completed) return;
    setIsTraining(true);
    setFeedback('⚙️ Backpropagating derivatives. Adjusting weights by moving opposite to gradient directions...');
  };

  const resetActivity = () => {
    setEpoch(0);
    setLoss(1.45);
    setAccuracy(38);
    setIsTraining(false);
    setHistory([{ epoch: 0, loss: 1.45 }]);
    setFeedback('');
    setCompleted(false);
  };

  // Convert training history to SVG path string for loss graphing
  const getLossGraphPath = () => {
    // Domain [0, 100] -> X coords [10, 190]
    // Range [0, 1.5] -> Y coords [170, 20]
    const points = history.map(item => {
      const x = 10 + (item.epoch / 100) * 180;
      const y = 170 - (item.loss / 1.5) * 150;
      return `${x},${y}`;
    });
    return `M ${points.join(' L ')}`;
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>⚙️ Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Live Training Dashboard */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>⚡ Live Training Metrics</h2>
          <p className={styles.panelSubtitle}>Watch weight optimizations drop the cost error curve:</p>

          <div className={styles.metricsRow}>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Epoch Iteration</span>
              <strong className={styles.metricValue}>{epoch} / 100</strong>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Current Loss (Cost)</span>
              <strong className={styles.metricValue} style={{ color: loss < 0.1 ? '#10b981' : '#ef4444' }}>
                {loss}
              </strong>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Accuracy</span>
              <strong className={styles.metricValue} style={{ color: '#3b82f6' }}>
                {accuracy}%
              </strong>
            </div>
          </div>

          <div className={styles.graphContainer}>
            <span className={styles.yAxisLabel}>Loss Curve</span>
            <svg className={styles.svgGraph} viewBox="0 0 200 200">
              {/* Axes */}
              <line x1="10" y1="170" x2="190" y2="170" stroke="#4b5563" strokeWidth="1" />
              <line x1="10" y1="20" x2="10" y2="170" stroke="#4b5563" strokeWidth="1" />

              {/* Loss path */}
              <path
                d={getLossGraphPath()}
                fill="none"
                stroke="#dc2626"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Live tracker point */}
              {history.length > 0 && (
                <circle
                  cx={10 + (epoch / 100) * 180}
                  cy={170 - (loss / 1.5) * 150}
                  r="5"
                  fill="#ef4444"
                />
              )}
            </svg>
            <span className={styles.xAxisLabel}>Epochs (Training Steps)</span>
          </div>
        </div>

        {/* Right Panel: Controls & descriptions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Training Controls</h2>
          <p className={styles.panelSubtitle}>Initiate Backpropagation and monitor network outputs:</p>

          <div className={styles.controlsBox}>
            <p className={styles.explanationText}>
              In neural network training, we calculate the **Loss (Cost)** representing classification errors.
              **Backpropagation** computes error derivatives, shifting network weight vectors in opposite directions to minimize loss.
            </p>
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
                onClick={handleStartTraining}
                disabled={isTraining}
              >
                {isTraining ? '⚙️ Training Model...' : '▶️ Run Training Loop'}
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Train Again 🔄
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
            **Backpropagation & Loss Optimization** forms the core mathematical engine behind model learning.
            By calculating derivatives of errors relative to weights, models adjust connections over training epochs, driving cost boundaries down to achieve high-accuracy classifications.
          </p>
        </div>
      </footer>
    </div>
  );
}
