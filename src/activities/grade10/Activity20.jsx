import React, { useState, useEffect } from 'react';
import config from './Activity20.config.json';
import styles from './Activity20.module.css';

export default function Activity20() {
  const [lapStep, setLapStep] = useState(0);
  const [isDriving, setIsDriving] = useState(false);
  const [showSensors, setShowSensors] = useState(true);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  // Winding track coordinates: a simple closed spline/loop for visual pathing
  // 100 step coordinates
  const getCarPos = (step) => {
    const t = (step / 100) * Math.PI * 2;
    // Figure-8 pattern or nice ellipse
    const x = 100 + Math.sin(t) * 65;
    const y = 80 + Math.sin(t * 2) * 35;
    const angle = Math.atan2(Math.sin((step + 1) / 100 * Math.PI * 2 * 2) - Math.sin(t * 2), Math.sin((step + 1) / 100 * Math.PI * 2) - Math.sin(t)) * (180 / Math.PI);
    return { x, y, angle: angle || 0 };
  };

  const currentCar = getCarPos(lapStep);

  useEffect(() => {
    let timer;
    if (isDriving && lapStep < 100) {
      timer = setTimeout(() => {
        const nextStep = lapStep + 1;
        setLapStep(nextStep);

        if (nextStep >= 100) {
          setIsDriving(false);
          setFeedback('🎉 Autonomous drive successful! The neural network successfully mapped five-directional Lidar distance telemetry to steering vectors, completing the winding track lap with zero collision violations.');
          setCompleted(true);
        }
      }, 50);
    }
    return () => clearTimeout(timer);
  }, [isDriving, lapStep]);

  const handleStartDrive = () => {
    setLapStep(0);
    setIsDriving(true);
    setFeedback('🚀 Drive engaged. Lidar telemetry inputs streaming to control networks...');
    setCompleted(false);
  };

  const resetActivity = () => {
    setLapStep(0);
    setFeedback('');
    setCompleted(false);
    setIsDriving(false);
  };

  // Determine steering action based on current track curvature (using Figure-8 angles)
  const getSteeringText = () => {
    if (!isDriving && lapStep === 0) return 'Standby';
    const angle = currentCar.angle;
    if (angle > 15) return '↩️ Steering Left';
    if (angle < -15) return '↪️ Steering Right';
    return '⬆️ Moving Straight';
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🚗 Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Track viewer */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>🗺️ Racetrack Simulation</h2>
            <div className={styles.controlsRow}>
              <label className={styles.checkLabel}>
                <input
                  type="checkbox"
                  checked={showSensors}
                  onChange={(e) => setShowSensors(e.target.checked)}
                  disabled={isDriving}
                />
                Show Lidar Beams
              </label>
              <span className={styles.statusBadge}>Lap: {lapStep}%</span>
            </div>
          </div>

          <div className={styles.trackBox}>
            <svg className={styles.svgCanvas} viewBox="0 0 200 160">
              {/* Outer Track border */}
              <path
                d="M 100 35 C 180 35, 180 125, 100 125 C 20 125, 20 35, 100 35"
                fill="none"
                stroke="#334155"
                strokeWidth="24"
                strokeLinecap="round"
              />
              {/* Inner Track border */}
              <path
                d="M 100 35 C 180 35, 180 125, 100 125 C 20 125, 20 35, 100 35"
                fill="none"
                stroke="#0f172a"
                strokeWidth="12"
                strokeLinecap="round"
              />

              {/* Lidar distance sensors overlay */}
              {showSensors && isDriving && (
                <>
                  {/* Left-45 */}
                  <line x1={currentCar.x} y1={currentCar.y} x2={currentCar.x + Math.sin((currentCar.angle - 45) * Math.PI / 180) * 25} y2={currentCar.y - Math.cos((currentCar.angle - 45) * Math.PI / 180) * 25} stroke="#22c55e" strokeWidth="0.8" />
                  {/* Center */}
                  <line x1={currentCar.x} y1={currentCar.y} x2={currentCar.x + Math.sin(currentCar.angle * Math.PI / 180) * 35} y2={currentCar.y - Math.cos(currentCar.angle * Math.PI / 180) * 35} stroke="#22c55e" strokeWidth="0.8" />
                  {/* Right-45 */}
                  <line x1={currentCar.x} y1={currentCar.y} x2={currentCar.x + Math.sin((currentCar.angle + 45) * Math.PI / 180) * 25} y2={currentCar.y - Math.cos((currentCar.angle + 45) * Math.PI / 180) * 25} stroke="#22c55e" strokeWidth="0.8" />
                </>
              )}

              {/* Vehicle body */}
              <g transform={`translate(${currentCar.x}, ${currentCar.y}) rotate(${currentCar.angle})`}>
                <rect x="-6" y="-10" width="12" height="20" rx="2" fill="#ef4444" />
                {/* Windshield */}
                <rect x="-4" y="-7" width="8" height="5" fill="#38bdf8" opacity="0.8" />
              </g>
            </svg>
          </div>
        </div>

        {/* Right Panel: telemetry */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Control Telemetry</h2>
          <p className={styles.panelSubtitle}>Neural decisions and sensor inputs:</p>

          <div className={styles.telemetryGrid}>
            <div className={styles.telemetryItem}>
              <span>Engine Status:</span>
              <strong style={{ color: isDriving ? '#10b981' : '#f59e0b' }}>
                {isDriving ? 'ACTIVE (Autonomous)' : 'STANDBY'}
              </strong>
            </div>

            <div className={styles.telemetryItem}>
              <span>Speed:</span>
              <strong>{isDriving ? '35 km/h' : '0 km/h'}</strong>
            </div>

            <div className={styles.telemetryItem}>
              <span>Steering Vector:</span>
              <strong>{getSteeringText()}</strong>
            </div>

            {showSensors && (
              <div className={styles.sensorReadings}>
                <h4>📡 Lidar Range Readings:</h4>
                <div className={styles.ranges}>
                  <div>L-45: <code>{isDriving ? `${(20 + Math.sin(lapStep) * 5).toFixed(1)}m` : '0.0m'}</code></div>
                  <div>Center: <code>{isDriving ? `${(32 + Math.cos(lapStep) * 8).toFixed(1)}m` : '0.0m'}</code></div>
                  <div>R-45: <code>{isDriving ? `${(18 + Math.sin(lapStep) * 4).toFixed(1)}m` : '0.0m'}</code></div>
                </div>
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
                onClick={handleStartDrive}
                disabled={isDriving}
              >
                {isDriving ? '🚗 Steering Lap Path...' : '🔬 Run Autonomous Drive'}
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Circuit 🔄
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
            **Autonomous Vehicle Integration** is the combination of perceptual layers (sensors/lidar) with steering/throttle motors.
            By training deep neural networks to resolve correct steering adjustments matching distance metrics, cars navigate tracks safely.
          </p>
        </div>
      </footer>
    </div>
  );
}
