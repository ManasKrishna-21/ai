import React, { useState } from 'react';
import config from './Activity9.config.json';
import styles from './Activity9.module.css';

export default function Activity9() {
  const [cutoff, setCutoff] = useState(50);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleSliderChange = (val) => {
    setCutoff(val);
    if (val < 120) {
      setFeedback('⚠️ Warning: Background hum noise (0Hz - 100Hz) is still leaking into the parser. Set the slider higher.');
      setCompleted(false);
    } else if (val >= 120 && val <= 180) {
      setFeedback('🟢 Perfect! Hum noise is completely blocked, and you preserved all active voice frequencies. Tap "Verify Clean Wave" below!');
    } else {
      setFeedback('⚠️ Warning: Cutoff is too high! You are cutting off the vocal speech frequencies (starting at 150Hz-200Hz). Set it lower.');
      setCompleted(false);
    }
  };

  const verifyFilter = () => {
    if (cutoff >= 120 && cutoff <= 180) {
      setFeedback(`🎉 Excellent match! Cutoff set at ${cutoff}Hz. High-pass filter successfully activated! By stripping low-frequency electrical hum, speech recognition models can isolate clean phonemes for language transcription.`);
      setCompleted(true);
    } else {
      setFeedback('❌ Adjust the slider to isolate the vocal speech frequency band before validating!');
    }
  };

  const resetActivity = () => {
    setCutoff(50);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>💬 Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Audio Spectrum Chart */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📊 Audio Spectrum Visualizer</h2>
          <p className={styles.panelSubtitle}>Isolate the blue voice signal from the red low-frequency hum:</p>

          <div className={styles.chartContainer}>
            <svg viewBox="0 0 400 200" className={styles.svgSpectrum}>
              {/* Grid Lines */}
              <line x1="50" y1="20" x2="50" y2="170" stroke="rgba(255,255,255,0.05)" />
              <line x1="150" y1="20" x2="150" y2="170" stroke="rgba(255,255,255,0.05)" />
              <line x1="250" y1="20" x2="250" y2="170" stroke="rgba(255,255,255,0.05)" />
              <line x1="350" y1="20" x2="350" y2="170" stroke="rgba(255,255,255,0.05)" />

              {/* Red Hum Wave (0Hz - 100Hz area) */}
              <path
                d="M 50,150 Q 80,60 110,150 T 170,150"
                fill="none"
                stroke="#ef4444"
                strokeWidth="3.5"
                opacity={cutoff >= 120 ? 0.1 : 0.9}
              />
              <text x="70" y="50" fill="#ef4444" fontSize="10" opacity={cutoff >= 120 ? 0.2 : 0.8}>Electrical Hum</text>

              {/* Blue Voice Wave (150Hz - 350Hz area) */}
              <path
                d="M 180,110 Q 210,30 240,110 T 300,110 T 360,110"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                opacity={cutoff >= 200 ? 0.15 : 0.9}
              />
              <text x="250" y="40" fill="#3b82f6" fontSize="10" opacity={cutoff >= 200 ? 0.25 : 0.8}>Vocal Wave</text>

              {/* Filter Cutoff Line */}
              {/* Cutoff (0-300) mapped to X axis (50-350) */}
              <line
                x1={50 + (cutoff * 300) / 300}
                y1="10"
                x2={50 + (cutoff * 300) / 300}
                y2="180"
                stroke="#eab308"
                strokeWidth="2.5"
                strokeDasharray="4 4"
              />
              <text
                x={50 + (cutoff * 300) / 300 + 5}
                y="25"
                fill="#eab308"
                fontSize="9"
                fontWeight="bold"
              >
                Cutoff: {cutoff}Hz
              </text>

              {/* X Axis labels */}
              <text x="50" y="190" fill="var(--text-secondary)" fontSize="9">0Hz</text>
              <text x="150" y="190" fill="var(--text-secondary)" fontSize="9">100Hz</text>
              <text x="250" y="190" fill="var(--text-secondary)" fontSize="9">200Hz</text>
              <text x="350" y="190" fill="var(--text-secondary)" fontSize="9">300Hz</text>
            </svg>
          </div>
        </div>

        {/* Right Panel: Filter Slider */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎚️ Cutoff Controller</h2>
          <p className={styles.panelSubtitle}>Move the slider to block frequencies below the cutoff (High-Pass Filter):</p>

          <div className={styles.sliderBox}>
            <div className={styles.sliderHeader}>
              <span>High-Pass Cutoff Frequency:</span>
              <span className={styles.hzText}><strong>{cutoff} Hz</strong></span>
            </div>
            <input
              type="range"
              min="0"
              max="300"
              value={cutoff}
              onChange={(e) => handleSliderChange(parseInt(e.target.value))}
              className={styles.slider}
              disabled={completed}
            />
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${feedback.startsWith('❌') || feedback.startsWith('⚠️') ? styles.feedbackError : styles.feedbackSuccess}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={verifyFilter}>
                🔬 Verify Clean Wave
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Filter 🔄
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
            Speech recognition models do not process acoustic pressure waves as raw waveforms directly.
            They use **Fourier Transforms** to translate time-series waveforms into frequency maps called **Spectrograms**.
            Before parsing, filters clean low-frequency noise (like AC units or hums) so the model only inspects vocal frequency patterns!
          </p>
        </div>
      </footer>
    </div>
  );
}
