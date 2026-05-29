import React, { useState } from 'react';
import config from './Activity2.config.json';
import styles from './Activity2.module.css';

const TARGET_COLORS = [
  { name: '🌟 Bright Yellow', r: 255, g: 255, b: 0, desc: 'Mix Red and Green channels equally.' },
  { name: '🔮 Royal Magenta (Purple)', r: 255, g: 0, b: 255, desc: 'Mix Red and Blue channels equally.' },
  { name: '🌊 Ocean Cyan', r: 0, g: 255, b: 255, desc: 'Mix Green and Blue channels equally.' },
  { name: '🥚 Pure White', r: 255, g: 255, b: 255, desc: 'Turn on all color channels to maximum brightness.' }
];

export default function Activity2() {
  const [targetIndex, setTargetIndex] = useState(0);
  const [red, setRed] = useState(128);
  const [green, setGreen] = useState(128);
  const [blue, setBlue] = useState(128);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const currentTarget = TARGET_COLORS[targetIndex];

  const verifyColor = () => {
    const rDiff = Math.abs(red - currentTarget.r);
    const gDiff = Math.abs(green - currentTarget.g);
    const bDiff = Math.abs(blue - currentTarget.b);

    if (rDiff <= 20 && gDiff <= 20 && bDiff <= 20) {
      if (targetIndex < TARGET_COLORS.length - 1) {
        setFeedback(`🎉 Perfect match! You created ${currentTarget.name}! Now let's try the next color.`);
        setTargetIndex(prev => prev + 1);
        // Reset sliders slightly to not give away next one immediately
        setRed(128);
        setGreen(128);
        setBlue(128);
      } else {
        setFeedback('🎉 Incredible! You matched all four target colors! You have mastered additive RGB color mixing and understand how screen pixels illuminate.');
        setCompleted(true);
      }
    } else {
      setFeedback('❌ Not quite matching yet. Look at the difference between the swatches and adjust the sliders!');
    }
  };

  const resetActivity = () => {
    setTargetIndex(0);
    setRed(128);
    setGreen(128);
    setBlue(128);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🎨 Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Color Swatches & Subpixels */}
        <div className={styles.panel}>
          <div className={styles.swatchHeader}>
            <h2 className={styles.panelTitle}>👀 Matching Challenge ({targetIndex + 1}/{TARGET_COLORS.length})</h2>
            <span className={styles.targetLabel}>{completed ? '✅ Finished' : 'Matching: ' + currentTarget.name}</span>
          </div>
          
          <div className={styles.swatchComparison}>
            <div className={styles.swatchContainer}>
              <span className={styles.swatchTitle}>Your Mix</span>
              <div
                className={styles.colorSwatch}
                style={{ backgroundColor: `rgb(${red}, ${green}, ${blue})` }}
              />
              <code className={styles.rgbValue}>rgb({red}, {green}, {blue})</code>
            </div>

            <div className={styles.swatchContainer}>
              <span className={styles.swatchTitle}>Target Color</span>
              <div
                className={styles.colorSwatch}
                style={{ backgroundColor: `rgb(${currentTarget.r}, ${currentTarget.g}, ${currentTarget.b})` }}
              />
              <code className={styles.rgbValue}>rgb({currentTarget.r}, {currentTarget.g}, {currentTarget.b})</code>
            </div>
          </div>

          <div className={styles.subpixelsContainer}>
            <h4>🔬 Microscopic Subpixel View:</h4>
            <p className={styles.panelSubtitle}>Here is how your screen's physical subpixels illuminate under this mix:</p>
            <div className={styles.subpixelGrid}>
              <div className={styles.subpixel} style={{ backgroundColor: '#ef4444', opacity: red / 255 || 0.15 }} />
              <div className={styles.subpixel} style={{ backgroundColor: '#22c55e', opacity: green / 255 || 0.15 }} />
              <div className={styles.subpixel} style={{ backgroundColor: '#3b82f6', opacity: blue / 255 || 0.15 }} />
            </div>
          </div>
        </div>

        {/* Right: Mixing Controls */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎛️ Color Mixing Console</h2>
          <p className={styles.panelSubtitle}>Adjust the Red, Green, and Blue sliders to match the swatches:</p>

          <div className={styles.slidersContainer}>
            {/* Red */}
            <div className={styles.sliderGroup}>
              <div className={styles.sliderHeader}>
                <span style={{ color: '#ef4444' }}>🔴 Red (R): <strong>{red}</strong></span>
                <span>[0-255]</span>
              </div>
              <input
                type="range"
                min="0"
                max="255"
                value={red}
                onChange={(e) => setRed(parseInt(e.target.value))}
                className={styles.slider}
                disabled={completed}
              />
            </div>

            {/* Green */}
            <div className={styles.sliderGroup}>
              <div className={styles.sliderHeader}>
                <span style={{ color: '#22c55e' }}>🟢 Green (G): <strong>{green}</strong></span>
                <span>[0-255]</span>
              </div>
              <input
                type="range"
                min="0"
                max="255"
                value={green}
                onChange={(e) => setGreen(parseInt(e.target.value))}
                className={styles.slider}
                disabled={completed}
              />
            </div>

            {/* Blue */}
            <div className={styles.sliderGroup}>
              <div className={styles.sliderHeader}>
                <span style={{ color: '#3b82f6' }}>🔵 Blue (B): <strong>{blue}</strong></span>
                <span>[0-255]</span>
              </div>
              <input
                type="range"
                min="0"
                max="255"
                value={blue}
                onChange={(e) => setBlue(parseInt(e.target.value))}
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
              <button className={styles.btnVerify} onClick={verifyColor}>
                ⚖️ Validate Color Match
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Restart Mixing Challenge 🔄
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
            Digital color cameras and displays divide light spectrums into three main color channels: **Red, Green, and Blue (RGB)**.
            Because light mixes **additively**, adding Red and Green makes Yellow, and combining all channels at maximum intensity creates White.
            Each pixel in an image file holds three numbers representing channel intensities (usually between 0 and 255).
          </p>
        </div>
      </footer>
    </div>
  );
}
