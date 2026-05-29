import React, { useState, useEffect } from 'react';
import config from './Activity3.config.json';
import styles from './Activity3.module.css';

export default function Activity3() {
  const [threshold, setThreshold] = useState(95); // default too high
  const [dataPoints, setDataPoints] = useState([42, 45, 43, 44, 46, 42, 43, 44, 45, 42]);
  const [isSpiking, setIsSpiking] = useState(false);
  const [alertStatus, setAlertStatus] = useState('🟢 Nominal Operations');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  // Tick rolling data
  useEffect(() => {
    if (completed) return;
    const interval = setInterval(() => {
      setDataPoints(prev => {
        let baseVal;
        if (isSpiking) {
          baseVal = 88 + Math.random() * 10; // Spikes up to 98
        } else {
          baseVal = 40 + Math.random() * 8; // Normal (40-48)
        }
        const val = Math.round(baseVal);
        const updated = [...prev, val];
        if (updated.length > 15) updated.shift();
        return updated;
      });
    }, 800);
    return () => clearInterval(interval);
  }, [isSpiking, completed]);

  // Check alarm flags live
  useEffect(() => {
    const latest = dataPoints[dataPoints.length - 1] || 40;
    if (latest > threshold) {
      if (threshold < 60) {
        setAlertStatus('🚨 FALSE ALARM (Threshold set too low for normal noise!)');
      } else {
        setAlertStatus(`🚨 CRITICAL OUTLIER DETECTED (Value ${latest}°C exceeds ${threshold}°C!)`);
      }
    } else {
      setAlertStatus('🟢 Nominal Operations');
    }
  }, [dataPoints, threshold]);

  const triggerSpike = () => {
    setIsSpiking(true);
    setTimeout(() => {
      setIsSpiking(false);
    }, 4000); // 4 seconds of fail burst
  };

  const handleVerify = () => {
    const latest = dataPoints[dataPoints.length - 1] || 40;
    const hasAnomaly = latest > threshold;
    const isThresholdGood = threshold >= 75 && threshold <= 90;

    if (hasAnomaly && isThresholdGood) {
      setFeedback(`🎉 Perfect calibration! With the Upper Alarm Limit set to ${threshold}°C, your model ignores normal operational warmth (~45°C) but instantly catches the motor spike anomalies before mechanical failure occurs. You configured a robust threshold filter!`);
      setCompleted(true);
    } else if (threshold < 75) {
      setFeedback('❌ False alarms are triggering! Your threshold is set too low, meaning normal machine warmth causes alarm triggers. Move the threshold up (between 75°C and 90°C) and try again.');
    } else {
      setFeedback('❌ Spike went undetected. Your threshold is set too high (above the maximum spike temp). Lower the threshold (between 75°C and 90°C) and trigger a Failure Burst to catch the anomaly!');
    }
  };

  const resetActivity = () => {
    setThreshold(95);
    setDataPoints([42, 45, 43, 44, 46, 42, 43, 44, 45, 42]);
    setIsSpiking(false);
    setAlertStatus('🟢 Nominal Operations');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🌡️ Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Plotter view */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📈 Temperature Sensor Outlier Plot</h2>
            <button
              onClick={triggerSpike}
              className={`${styles.spikeBtn} ${isSpiking ? styles.spikeBtnActive : ''}`}
              disabled={completed || isSpiking}
            >
              ⚡ Trigger Failure Burst
            </button>
          </div>

          <div className={styles.plotContainer}>
            <svg viewBox="0 0 450 200" className={styles.svgPlot}>
              {/* Grid Lines */}
              <line x1="10" y1="20" x2="430" y2="20" stroke="rgba(255,255,255,0.05)" />
              <line x1="10" y1="100" x2="430" y2="100" stroke="rgba(255,255,255,0.05)" />
              <line x1="10" y1="180" x2="430" y2="180" stroke="rgba(255,255,255,0.05)" />

              {/* Threshold Alarm line */}
              {/* Map 40-110 to Y range (180 to 20) */}
              {(() => {
                const percent = (threshold - 40) / (110 - 40);
                const y = 180 - percent * 160;
                return (
                  <g>
                    <line x1="10" y1={y} x2="430" y2={y} stroke="#ef4444" strokeWidth="2" strokeDasharray="5 5" />
                    <text x="310" y={y - 6} fill="#ef4444" fontSize="10" fontWeight="bold">
                      Alarm limit: {threshold}°C
                    </text>
                  </g>
                );
              })()}

              {/* Connecting line */}
              {dataPoints.length > 1 && (
                <polyline
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="2"
                  points={dataPoints.map((val, idx) => {
                    const x = (idx / 14) * 410 + 20;
                    const percent = (val - 40) / (110 - 40);
                    const y = 180 - percent * 160;
                    return `${x},${y}`;
                  }).join(' ')}
                />
              )}

              {/* Points */}
              {dataPoints.map((val, idx) => {
                const x = (idx / 14) * 410 + 20;
                const percent = (val - 40) / (110 - 40);
                const y = 180 - percent * 160;
                const isOver = val > threshold;
                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r={isOver ? '6' : '4'}
                    fill={isOver ? '#ef4444' : '#10b981'}
                    className={isOver ? styles.pulsePoint : ''}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right Panel: Controls & feedback */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🛡️ Alarm Boundary Control</h2>
          <p className={styles.panelSubtitle}>Tune the outlier detection threshold limits:</p>

          <div className={styles.statusBox}>
            <div className={styles.statusRow}>
              <span>Engine Status:</span>
              <strong style={{ color: alertStatus.startsWith('🟢') ? '#10b981' : '#ef4444' }}>
                {alertStatus}
              </strong>
            </div>
            <div className={styles.statusRow}>
              <span>Latest Temp Reading:</span>
              <code className={styles.tempCode}>{dataPoints[dataPoints.length - 1] || 40}°C</code>
            </div>
          </div>

          <div className={styles.sliderBox}>
            <div className={styles.sliderHeader}>
              <span>Upper Threshold Limit:</span>
              <span><strong>{threshold}°C</strong></span>
            </div>
            <input
              type="range"
              min="40"
              max="110"
              value={threshold}
              onChange={(e) => setThreshold(parseInt(e.target.value))}
              className={styles.slider}
              disabled={completed}
            />
            <div className={styles.sliderLabels}>
              <span>40°C</span>
              <span>75-90°C (Target)</span>
              <span>110°C</span>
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
                🔬 Test & Verify Alarm Model
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Calibration 🔄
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
            **Anomaly Detection** is the identification of rare events, items, or observations which raise suspicions by differing significantly from the majority of the data.
            Setting boundaries (like standard deviations or static thresholds) flags outlier points without misinterpreting high normal noise.
          </p>
        </div>
      </footer>
    </div>
  );
}
