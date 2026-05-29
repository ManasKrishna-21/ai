import React, { useState } from 'react';
import config from './Activity17.config.json';
import styles from './Activity17.module.css';

export default function Activity17() {
  const [accessory, setAccessory] = useState('visor'); // visor, crown, mustache
  const [scale, setScale] = useState(0.6);
  const [rotation, setRotation] = useState(-30);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const getStatus = () => {
    const isScaleOk = scale >= 0.9 && scale <= 1.1;
    const isRotOk = rotation >= -5 && rotation <= 5;
    if (isScaleOk && isRotOk) {
      return { text: '🟢 AR Filter Aligned & Locked', active: true, color: '#10b981' };
    }
    if (!isScaleOk) {
      return { text: '🔴 Visor Scale Mismatched', active: false, color: '#ef4444' };
    }
    return { text: '🔴 Visor Angle Mismatched', active: false, color: '#f59e0b' };
  };

  const status = getStatus();

  const handleVerify = () => {
    if (status.active) {
      setFeedback('🎉 AR alignment successful! Visor composite rendered at 1:1 scale and 0° tilt. You successfully built and calibrated an AR filter pipeline! In production engines, these scale and rotation parameters update at 60fps to follow coordinates calculated by face mesh networks.');
      setCompleted(true);
    } else {
      setFeedback('❌ Alignment failed. Adjust the scale closer to 1.0 and rotation angle closer to 0° to align the filter with the face guides!');
    }
  };

  const resetActivity = () => {
    setAccessory('visor');
    setScale(0.6);
    setRotation(-30);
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
        {/* Left Panel: Viewport */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎥 AR Filter Viewport</h2>
          <p className={styles.panelSubtitle}>Align the accessory to fit the target face landmarks:</p>

          <div className={styles.viewport}>
            <svg viewBox="0 0 300 300" className={styles.viewportSvg}>
              {/* Face Guide Reference (Dotted) */}
              <ellipse cx="150" cy="150" rx="80" ry="100" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeDasharray="5 5" />
              {/* Eye Guides */}
              <ellipse cx="120" cy="130" rx="10" ry="6" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              <ellipse cx="180" cy="130" rx="10" ry="6" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              {/* Nose Guide */}
              <path d="M 150,135 L 145,160 L 155,160 Z" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              {/* Mouth Guide */}
              <path d="M 130,195 Q 150,210 170,195" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />

              {/* AR ACCESSORY OVERLAY */}
              <g
                style={{
                  transform: `translate(150px, 150px) scale(${scale}) rotate(${rotation}deg) translate(-150px, -150px)`,
                  transformOrigin: '150px 150px',
                  transition: 'transform 0.1s ease-out'
                }}
              >
                {accessory === 'visor' && (
                  /* Cyber Robot Visor (Anchored to eyes: Y=130) */
                  <g>
                    <rect x="90" y="118" width="120" height="24" rx="6" fill="rgba(59, 130, 246, 0.7)" stroke="#3b82f6" strokeWidth="2" />
                    <line x1="90" y1="130" x2="210" y2="130" stroke="#93c5fd" strokeWidth="2" strokeDasharray="3 3" />
                  </g>
                )}

                {accessory === 'crown' && (
                  /* Crown (Anchored to head: Y=50) */
                  <g>
                    <path d="M 100,80 L 115,40 L 135,65 L 150,30 L 165,65 L 185,40 L 200,80 Z" fill="rgba(234, 179, 8, 0.75)" stroke="#eab308" strokeWidth="2" />
                    <circle cx="150" cy="30" r="4" fill="#ef4444" />
                    <circle cx="115" cy="40" r="3.5" fill="#3b82f6" />
                    <circle cx="185" cy="40" r="3.5" fill="#3b82f6" />
                  </g>
                )}

                {accessory === 'mustache' && (
                  /* Mustache (Anchored below nose: Y=175) */
                  <path d="M 120,175 Q 135,160 150,175 Q 165,160 180,175 Q 150,195 120,175" fill="rgba(0,0,0,0.85)" stroke="#fff" strokeWidth="1" />
                )}
              </g>
            </svg>
          </div>

          <div className={styles.assetSelector}>
            <button
              onClick={() => setAccessory('visor')}
              className={`${styles.selBtn} ${accessory === 'visor' ? styles.selBtnActive : ''}`}
            >
              🕶️ Visor Filter
            </button>
            <button
              onClick={() => setAccessory('crown')}
              className={`${styles.selBtn} ${accessory === 'crown' ? styles.selBtnActive : ''}`}
            >
              👑 Crown Filter
            </button>
            <button
              onClick={() => setAccessory('mustache')}
              className={`${styles.selBtn} ${accessory === 'mustache' ? styles.selBtnActive : ''}`}
            >
              👨 Mustache Filter
            </button>
          </div>
        </div>

        {/* Right Panel: Calibration dials */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎛️ Filter Alignment Board</h2>
          <p className={styles.panelSubtitle}>Align the filter accessory to match the user guide landmarks:</p>

          <div className={styles.statusBox}>
            <div className={styles.statusRow}>
              <span>Status:</span>
              <strong style={{ color: status.color }}>{status.text}</strong>
            </div>
          </div>

          <div className={styles.sliderGroup}>
            <div className={styles.sliderBox}>
              <div className={styles.sliderHeader}>
                <span>Accessory Scale:</span>
                <span><strong>{scale.toFixed(1)}x</strong> <small>(Target: 1.0x)</small></span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={scale}
                onChange={(e) => setScale(parseFloat(e.target.value))}
                className={styles.slider}
                disabled={completed}
              />
            </div>

            <div className={styles.sliderBox}>
              <div className={styles.sliderHeader}>
                <span>Rotation Angle:</span>
                <span><strong>{rotation}°</strong> <small>(Target: 0°)</small></span>
              </div>
              <input
                type="range"
                min="-45"
                max="45"
                value={rotation}
                onChange={(e) => setRotation(parseInt(e.target.value))}
                className={styles.slider}
                disabled={completed}
              />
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
                🔬 Verify AR Overlay Filter
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Alignment 🔄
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
            **Augmented Reality Filter Overlay** maps virtual objects (textures, visors, 3D meshes) directly onto a user's face coordinate matrix.
            To keep items anchored, engine algorithms continuously calculate scale ratios (distance between eyes) and angle rotations (tilt vector between eyes) to align and scale assets perfectly!
          </p>
        </div>
      </footer>
    </div>
  );
}
