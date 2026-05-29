import React, { useState } from 'react';
import config from './Activity16.config.json';
import styles from './Activity16.module.css';

export default function Activity16() {
  const [expression, setExpression] = useState('neutral'); // neutral, smile, surprise
  const [segments, setSegments] = useState({
    jawline: true,
    eyebrows: false,
    eyes: true,
    mouth: false
  });
  const [meshDensity, setMeshDensity] = useState(68);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const toggleSegment = (key) => {
    setSegments(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getMouthPath = () => {
    if (expression === 'smile') {
      return 'M 160,210 Q 200,240 240,210 Q 200,225 160,210';
    }
    if (expression === 'surprise') {
      return 'M 175,215 Q 200,250 225,215 Q 200,195 175,215';
    }
    return 'M 170,210 L 230,210 Q 200,215 170,210';
  };

  const getLeftEyeCenter = () => {
    if (expression === 'surprise') return { x: 145, y: 125, r: 8 };
    return { x: 145, y: 130, r: 6 };
  };

  const getRightEyeCenter = () => {
    if (expression === 'surprise') return { x: 255, y: 125, r: 8 };
    return { x: 255, y: 130, r: 6 };
  };

  const handleVerify = () => {
    if (!segments.jawline || !segments.eyebrows || !segments.eyes || !segments.mouth) {
      setFeedback('❌ Tracking lock is incomplete. Please activate all 4 face mesh segments (Jawline, Eyebrows, Eyes, Mouth) to capture a full multi-point landmark contour!');
      return;
    }
    setFeedback('🎉 Outstanding lock! You mapped the multi-point facial landmark grid. These geometric coordinates enable computer vision models to measure biometric expression states (like drowsiness detection or smile analysis) independent of lighting conditions!');
    setCompleted(true);
  };

  const resetActivity = () => {
    setExpression('neutral');
    setSegments({ jawline: true, eyebrows: false, eyes: true, mouth: false });
    setFeedback('');
    setCompleted(false);
  };

  const leftEye = getLeftEyeCenter();
  const rightEye = getRightEyeCenter();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>👁️ Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Facial Mesh Viewport */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>👤 Facial Landmark Viewport</h2>
          <p className={styles.panelSubtitle}>Change facial expressions to see landmark coordinates adjust in real-time:</p>

          <div className={styles.viewport}>
            <svg viewBox="0 0 400 320" className={styles.faceSvg}>
              {/* Stylized Face Contour */}
              <ellipse cx="200" cy="160" rx="110" ry="135" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />

              {/* JAWLINE */}
              {segments.jawline && (
                <>
                  <path d="M 90,130 Q 90,260 200,295 Q 310,260 310,130" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="3 3" />
                  {/* Dots along jawline */}
                  {[90, 110, 135, 165, 200, 235, 265, 290, 310].map((x, idx) => {
                    const y = idx < 5 ? 130 + idx * 38 : 130 + (8 - idx) * 38;
                    const realY = idx === 4 ? 295 : y;
                    return <circle key={idx} cx={x} cy={realY} r="4" fill="#3b82f6" />;
                  })}
                </>
              )}

              {/* EYEBROWS */}
              {segments.eyebrows && (
                <>
                  {/* Left Eyebrow */}
                  <path d="M 120,105 Q 145,90 170,105" fill="none" stroke="#a855f7" strokeWidth="2.5" />
                  <circle cx="120" cy="105" r="3" fill="#a855f7" />
                  <circle cx="145" cy="97" r="3" fill="#a855f7" />
                  <circle cx="170" cy="105" r="3" fill="#a855f7" />

                  {/* Right Eyebrow */}
                  <path d="M 230,105 Q 255,90 280,105" fill="none" stroke="#a855f7" strokeWidth="2.5" />
                  <circle cx="230" cy="105" r="3" fill="#a855f7" />
                  <circle cx="255" cy="97" r="3" fill="#a855f7" />
                  <circle cx="280" cy="105" r="3" fill="#a855f7" />
                </>
              )}

              {/* EYES */}
              {segments.eyes && (
                <>
                  {/* Left Eye */}
                  <ellipse cx="145" cy="130" rx="18" ry="12" fill="none" stroke="#10b981" strokeWidth="2" />
                  <circle cx={leftEye.x} cy={leftEye.y} r={leftEye.r} fill="#10b981" />
                  
                  {/* Right Eye */}
                  <ellipse cx="255" cy="130" rx="18" ry="12" fill="none" stroke="#10b981" strokeWidth="2" />
                  <circle cx={rightEye.x} cy={rightEye.y} r={rightEye.r} fill="#10b981" />
                </>
              )}

              {/* MOUTH */}
              {segments.mouth && (
                <>
                  <path d={getMouthPath()} fill="none" stroke="#ef4444" strokeWidth="2.5" />
                  {/* Mouth dots */}
                  {expression === 'smile' ? (
                    <>
                      <circle cx="160" cy="210" r="3.5" fill="#ef4444" />
                      <circle cx="200" cy="240" r="3.5" fill="#ef4444" />
                      <circle cx="240" cy="210" r="3.5" fill="#ef4444" />
                    </>
                  ) : expression === 'surprise' ? (
                    <>
                      <circle cx="175" cy="215" r="3.5" fill="#ef4444" />
                      <circle cx="200" cy="250" r="3.5" fill="#ef4444" />
                      <circle cx="225" cy="215" r="3.5" fill="#ef4444" />
                    </>
                  ) : (
                    <>
                      <circle cx="170" cy="210" r="3.5" fill="#ef4444" />
                      <circle cx="200" cy="210" r="3.5" fill="#ef4444" />
                      <circle cx="230" cy="210" r="3.5" fill="#ef4444" />
                    </>
                  )}
                </>
              )}
            </svg>
          </div>

          <div className={styles.expressionConsole}>
            <button
              onClick={() => setExpression('neutral')}
              className={`${styles.expBtn} ${expression === 'neutral' ? styles.expBtnActive : ''}`}
            >
              😐 Neutral
            </button>
            <button
              onClick={() => setExpression('smile')}
              className={`${styles.expBtn} ${expression === 'smile' ? styles.expBtnActive : ''}`}
            >
              😊 Smile
            </button>
            <button
              onClick={() => setExpression('surprise')}
              className={`${styles.expBtn} ${expression === 'surprise' ? styles.expBtnActive : ''}`}
            >
              😲 Surprise
            </button>
          </div>
        </div>

        {/* Right Panel: Calibration checkboxes and density */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>⚙️ Landmark Segment Configuration</h2>
          <p className={styles.panelSubtitle}>Activate all contour segments to capture complete facial structures:</p>

          <div className={styles.checkboxGrid}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={segments.jawline}
                onChange={() => toggleSegment('jawline')}
                disabled={completed}
              />
              <span className={styles.checkText}>Jawline Tracker (Blue)</span>
            </label>

            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={segments.eyebrows}
                onChange={() => toggleSegment('eyebrows')}
                disabled={completed}
              />
              <span className={styles.checkText}>Eyebrow Tracker (Purple)</span>
            </label>

            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={segments.eyes}
                onChange={() => toggleSegment('eyes')}
                disabled={completed}
              />
              <span className={styles.checkText}>Eye Tracking Contour (Green)</span>
            </label>

            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={segments.mouth}
                onChange={() => toggleSegment('mouth')}
                disabled={completed}
              />
              <span className={styles.checkText}>Mouth/Lip Outlines (Red)</span>
            </label>
          </div>

          <div className={styles.sliderBox}>
            <div className={styles.sliderHeader}>
              <span>Mesh Coordinates Complexity:</span>
              <span><strong>{meshDensity} Landmarks</strong></span>
            </div>
            <input
              type="range"
              min="5"
              max="468"
              step="5"
              value={meshDensity}
              onChange={(e) => setMeshDensity(parseInt(e.target.value))}
              className={styles.slider}
              disabled={completed}
            />
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Verify Facial Landmark Lock
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Mesh 🔄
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
            Facial recognition models rely on **Landmark Meshes** consisting of specific geometric coordinates (e.g. eye centers, lip edges, jaw curves).
            By running light neural network regressions, these landmarks are mapped onto faces dynamically, supporting expressions, head tilts, and focus tracking.
          </p>
        </div>
      </footer>
    </div>
  );
}
