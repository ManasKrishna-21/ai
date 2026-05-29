import React, { useState, useEffect, useRef } from 'react';
import config from './Activity15.config.json';
import styles from './Activity15.module.css';

export default function Activity15() {
  const [tolerance, setTolerance] = useState(50);
  const [pos, setPos] = useState({ x: 150, y: 150 });
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const containerRef = useRef(null);

  // Smooth target movements in simulation
  useEffect(() => {
    if (completed) return;
    const interval = setInterval(() => {
      // Random walk around center
      setPos(prev => {
        const dx = (Math.random() - 0.5) * 30;
        const dy = (Math.random() - 0.5) * 30;
        let nx = Math.max(40, Math.min(260, prev.x + dx));
        let ny = Math.max(40, Math.min(260, prev.y + dy));
        return { x: Math.round(nx), y: Math.round(ny) };
      });
    }, 800);
    return () => clearInterval(interval);
  }, [completed]);

  const handleMouseMove = (e) => {
    if (completed || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(20, Math.min(280, e.clientX - rect.left));
    const y = Math.max(20, Math.min(280, e.clientY - rect.top));
    setPos({ x: Math.round(x), y: Math.round(y) });
  };

  const getStatus = () => {
    if (tolerance < 30) {
      return { text: '🔴 Target Lost (Tolerance too low)', color: '#ef4444', active: false };
    }
    if (tolerance > 85) {
      return { text: '🔴 Tracking Unstable (Background noise leaking)', color: '#f59e0b', active: false };
    }
    return { text: '🟢 Target Locked Successfully', color: '#10b981', active: true };
  };

  const status = getStatus();

  const handleVerify = () => {
    if (status.active) {
      setFeedback(`🎉 Target locked! Coordinates verified at X: ${pos.x}, Y: ${pos.y}. You successfully configured the color object tracker! Bounding box dimensions scale to match target size.`);
      setCompleted(true);
    } else {
      setFeedback('❌ Cannot lock tracking. Adjust the Chroma Tolerance slider to focus specifically on the green target area!');
    }
  };

  const resetActivity = () => {
    setTolerance(50);
    setPos({ x: 150, y: 150 });
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>👁️ Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Tracker viewport */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎥 Object Tracker Viewport</h2>
          <p className={styles.panelSubtitle}>Hover your mouse inside the box to move the green target, or watch it wander:</p>

          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className={styles.viewport}
          >
            {/* Target ball */}
            <div
              className={styles.greenBall}
              style={{
                left: `${pos.x}px`,
                top: `${pos.y}px`,
                transform: 'translate(-50%, -50%)'
              }}
            />

            {/* Bounding box (Only active if tolerance is good) */}
            {tolerance >= 30 && (
              <div
                className={`${styles.boundingBox} ${tolerance > 85 ? styles.boxUnstable : ''}`}
                style={{
                  left: `${pos.x}px`,
                  top: `${pos.y}px`,
                  width: tolerance > 85 ? '120px' : '65px',
                  height: tolerance > 85 ? '120px' : '65px',
                  transform: 'translate(-50%, -50%)'
                }}
              >
                {/* Crosshairs */}
                <div className={styles.crosshairX} />
                <div className={styles.crosshairY} />
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Calibration sliders and coords */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎛️ Calibration Control Board</h2>
          <p className={styles.panelSubtitle}>Tune the color filters to capture target coordinates:</p>

          <div className={styles.statsCard}>
            <div className={styles.coordRow}>
              <span>Target Center Coordinate:</span>
              <code className={styles.coords}>X: {pos.x}, Y: {pos.y}</code>
            </div>
            <div className={styles.coordRow}>
              <span>Status:</span>
              <strong style={{ color: status.color }}>{status.text}</strong>
            </div>
          </div>

          <div className={styles.sliderBox}>
            <div className={styles.sliderHeader}>
              <span>Chroma Tolerance Range:</span>
              <span><strong>{tolerance}%</strong></span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={tolerance}
              onChange={(e) => setTolerance(parseInt(e.target.value))}
              className={styles.slider}
              disabled={completed}
            />
            <div className={styles.sliderLabels}>
              <span>Too Tight</span>
              <span>Perfect Range</span>
              <span>Too Loose</span>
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
                🔬 Lock Tracking Coordinates
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Calibrate Again 🔄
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
            **Color Segmentation** isolates objects based on chromatic attributes (like Hue and Saturation ranges) rather than pixel values alone.
            Once target pixels are highlighted, algorithms calculate the **bounding box** limits and compute the center coordinate $(X, Y)$ using moment equations, allowing real-time object tracking!
          </p>
        </div>
      </footer>
    </div>
  );
}
