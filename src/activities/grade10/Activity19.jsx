import React, { useState, useEffect, useRef } from 'react';
import config from './Activity19.config.json';
import styles from './Activity19.module.css';

export default function Activity19() {
  const videoRef = useRef(null);
  const [streamActive, setStreamActive] = useState(false);
  const [filterType, setFilterType] = useState('clean'); // clean, deepfake
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [diagnostics, setDiagnostics] = useState([]);
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [webcamError, setWebcamError] = useState(false);

  // Setup webcam stream
  useEffect(() => {
    let activeStream = null;
    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          activeStream = stream;
          setStreamActive(true);
        }
      })
      .catch(err => {
        console.warn("Webcam access denied or unavailable: ", err);
        setWebcamError(true);
      });

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Scan timing loop
  useEffect(() => {
    let timer;
    if (isScanning && scanProgress < 100) {
      timer = setTimeout(() => {
        const nextProgress = scanProgress + 10;
        setScanProgress(nextProgress);

        const logs = [
          'Initializing face mesh alignment...',
          'Detecting landmark coordinates...',
          'Evaluating corneal reflection symmetry...',
          'Auditing pixel edge discontinuities...',
          'Analyzing micro-expression dynamics...',
          'Calculating GAN texture artifacts...'
        ];
        const currentLogIdx = Math.floor(nextProgress / 20);
        if (logs[currentLogIdx] && !diagnostics.includes(logs[currentLogIdx])) {
          setDiagnostics(prev => [...prev, logs[currentLogIdx]]);
        }

        if (nextProgress >= 100) {
          setIsScanning(false);
          // Evaluate scan based on filter preset
          if (filterType === 'clean') {
            setFeedback('🎉 Genuine biological source verified! Scan parameters report: 99.4% genuine confidence. Corneal reflections are consistent, and landmarks exhibit natural micro-movements.');
            setCompleted(true);
          } else {
            setFeedback('⚠️ Synthetic Deepfake Alert! Scan parameters report: 98.7% fake confidence. Anomalous light reflection asymmetries and boundary pixel noise indicate generative neural synthesis.');
          }
        }
      }, 200);
    }
    return () => clearTimeout(timer);
  }, [isScanning, scanProgress, filterType, diagnostics]);

  const handleScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setDiagnostics([]);
    setFeedback('');
  };

  const resetActivity = () => {
    setFilterType('clean');
    setIsScanning(false);
    setScanProgress(0);
    setDiagnostics([]);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📹 Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Webcam stream with SVG scanning overlay */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📹 Biometric Stream Viewport</h2>
            <div className={styles.presets}>
              <button
                onClick={() => setFilterType('clean')}
                className={`${styles.presetBtn} ${filterType === 'clean' ? styles.presetBtnActive : ''}`}
                disabled={isScanning}
              >
                Original Stream
              </button>
              <button
                onClick={() => setFilterType('deepfake')}
                className={`${styles.presetBtn} ${filterType === 'deepfake' ? styles.presetBtnActive : ''}`}
                disabled={isScanning}
              >
                Simulated GAN Swap
              </button>
            </div>
          </div>

          <div className={styles.streamBox}>
            {webcamError ? (
              <div className={styles.webcamFallback}>
                <span>👤 [Simulated Avatar Active]</span>
                <div className={styles.simAvatar} />
              </div>
            ) : (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`${styles.videoFeed} ${filterType === 'deepfake' ? styles.deepfakeFilter : ''}`}
              />
            )}

            {/* Scanning Overlay Box */}
            <div className={styles.scannerOverlay}>
              <svg className={styles.svgOverlay} viewBox="0 0 200 200">
                {/* Targeting box */}
                <rect x="35" y="35" width="130" height="130" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4" />
                <path d="M 35 60 L 35 35 L 60 35 M 140 35 L 165 35 L 165 60 M 165 140 L 165 165 L 140 165 M 60 165 L 35 165 L 35 140" fill="none" stroke="#10b981" strokeWidth="2.5" />

                {/* Scan line */}
                {isScanning && (
                  <line
                    x1="35"
                    y1={35 + (scanProgress / 100) * 130}
                    x2="165"
                    y2={35 + (scanProgress / 100) * 130}
                    stroke="#10b981"
                    strokeWidth="2.5"
                    className={styles.scanningLine}
                  />
                )}
              </svg>
            </div>
          </div>
        </div>

        {/* Right Panel: Biometric logs */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Scanner Logs & Metrics</h2>
          <p className={styles.panelSubtitle}>Diagnostics results will display below:</p>

          <div className={styles.logsContainer}>
            {diagnostics.map((log, idx) => (
              <div key={idx} className={styles.logLine}>
                <code>[INFO] {log}</code>
              </div>
            ))}
            {isScanning && <div className={styles.progressLine}>Scanning progress: {scanProgress}%</div>}
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackWarning}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button
                className={styles.btnVerify}
                onClick={handleScan}
                disabled={isScanning}
              >
                {isScanning ? '🔬 Running Biometrics Scan...' : '🔬 Run Deepfake Biometric Scan'}
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Scan Again 🔄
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
            **Deepfake Detection Networks** scan biometric telemetry for telltale generative markers.
            While synthetic generator algorithms produce realistic textures, they often fail to synthesize micro-expression coordinate consistency or natural double-eye light reflections.
          </p>
        </div>
      </footer>
    </div>
  );
}
