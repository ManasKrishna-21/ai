import React, { useState, useEffect } from 'react';
import config from './Activity16.config.json';
import styles from './Activity16.module.css';

export default function Activity16() {
  const [kp, setKp] = useState(0.5);
  const [steps, setSteps] = useState(0);
  const [cartX, setCartX] = useState(100);
  const [poleAngle, setPoleAngle] = useState(8); // in degrees
  const [isSimulating, setIsSimulating] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  // Simulation physics frame loop
  useEffect(() => {
    let timer;
    if (isSimulating && steps < 100) {
      timer = setTimeout(() => {
        const nextSteps = steps + 1;
        setSteps(nextSteps);

        // Simple physics simulation based on Kp parameter
        // gravity pushes pole angle further out: angle_next = angle_prev + noise - Kp * angle_prev
        // If Kp is high enough, angle converges. If low, angle diverges
        const gravityEffect = 2.5; // push factor
        const correction = kp * poleAngle;
        const nextAngle = poleAngle + (poleAngle > 0 ? gravityEffect : -gravityEffect) - correction;

        // Clip cart position to remain on track
        const nextCartX = Math.max(30, Math.min(170, cartX - nextAngle * 1.5));

        setCartX(nextCartX);
        setPoleAngle(nextAngle);

        // Fail condition
        if (Math.abs(nextAngle) > 22) {
          setIsSimulating(false);
          setFeedback(`❌ Pole fell over! Balanced for ${nextSteps} steps. Proportional Gain (Kp) of ${kp} is too weak to correct gravity tilt before it tips.`);
        } else if (nextSteps >= 100) {
          setIsSimulating(false);
          setFeedback(`🎉 Stability achieved! The cart balanced the pole successfully for 100 steps. Your Proportional Gain (Kp) weight is optimal!`);
          setCompleted(true);
        }
      }, 60);
    }
    return () => clearTimeout(timer);
  }, [isSimulating, steps, poleAngle, kp, cartX]);

  const handleStartSim = () => {
    setSteps(0);
    setCartX(100);
    setPoleAngle(8); // Reset to a small starting lean
    setIsSimulating(true);
    setFeedback('🚀 Running physics simulation. Monitoring tilt angles and applying corrective forces...');
    setCompleted(false);
  };

  const resetActivity = () => {
    setSteps(0);
    setCartX(100);
    setPoleAngle(8);
    setKp(0.5);
    setFeedback('');
    setCompleted(false);
    setIsSimulating(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🕹️ Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Physics Viewport */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>⚖️ CartPole Physics Viewport</h2>
            <span className={styles.statusBadge}>Balanced: {steps} / 100 steps</span>
          </div>

          <div className={styles.viewportBox}>
            <svg className={styles.svgCanvas} viewBox="0 0 200 150">
              {/* Rail track */}
              <line x1="20" y1="110" x2="180" y2="110" stroke="#4b5563" strokeWidth="3" />

              {/* Cart */}
              <rect x={cartX - 20} y="95" width="40" height="15" rx="3" fill="#3b82f6" />
              {/* Wheels */}
              <circle cx={cartX - 12} cy="112" r="5" fill="#1e293b" />
              <circle cx={cartX + 12} cy="112" r="5" fill="#1e293b" />

              {/* Pole line */}
              {/* Calculate end coordinate based on angle (in radians) */}
              <line
                x1={cartX}
                y1="95"
                x2={cartX + Math.sin(poleAngle * Math.PI / 180) * 65}
                y2={95 - Math.cos(poleAngle * Math.PI / 180) * 65}
                stroke="#ef4444"
                strokeWidth="4.5"
                strokeLinecap="round"
              />

              {/* Angle indicator text */}
              <text x="10" y="20" fill="white" fontSize="9" fontFamily="monospace">
                Tilt Angle: {poleAngle.toFixed(1)}°
              </text>
            </svg>
          </div>

          <div className={styles.sliderControl}>
            <div className={styles.sliderHeader}>
              <span>Proportional Gain Kp (P): <strong>{kp.toFixed(1)}</strong></span>
            </div>
            <input
              type="range"
              min="0.1"
              max="3.0"
              step="0.1"
              value={kp}
              onChange={(e) => setKp(parseFloat(e.target.value))}
              className={styles.slider}
              disabled={isSimulating || completed}
            />
          </div>
        </div>

        {/* Right Panel: Controls */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Stability Controls</h2>
          <p className={styles.panelSubtitle}>Configure the controller gains and check stability:</p>

          <div className={styles.explanations}>
            <p className={styles.descText}>
              In control tasks, the **Proportional (P)** coefficient decides how hard the cart pushes back when it tilts.
              If Kp is too low, corrections are too weak.
              If Kp is set optimally, the closed-loop feedback keeps the pole balanced.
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
                onClick={handleStartSim}
                disabled={isSimulating}
              >
                {isSimulating ? '⚖️ Simulating Physics...' : '🔬 Start Physics Run'}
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
            **Control Loop Feedback** manages state balance in environments.
            By computing the difference between current state and target coordinates (error) and applying scaling coefficients (Kp), control agents generate corrective forces to maintain system equilibrium.
          </p>
        </div>
      </footer>
    </div>
  );
}
