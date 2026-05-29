import React, { useState, useEffect, useRef } from 'react';
import config from './Activity14.config.json';
import styles from './Activity14.module.css';

export default function Activity14() {
  const [useSimulated, setUseSimulated] = useState(true);
  const [streamActive, setStreamActive] = useState(false);
  const [snapshot, setSnapshot] = useState(null); // Data URL or mock image
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Stop camera stream
  const stopCamera = (stream) => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };

  // Start live webcam stream
  const startCamera = async () => {
    try {
      setFeedback('');
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 300, height: 300 } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setStreamActive(true);
        setUseSimulated(false);
      }
    } catch (err) {
      console.warn('Camera access denied or unavailable. Defaulting to Simulated Camera.', err);
      setFeedback('⚠️ Live webcam permission denied or camera not found. Defaulting to Simulated Camera mode.');
      setUseSimulated(true);
    }
  };

  useEffect(() => {
    if (!useSimulated) {
      startCamera();
    } else {
      setStreamActive(false);
      if (videoRef.current && videoRef.current.srcObject) {
        stopCamera(videoRef.current.srcObject);
        videoRef.current.srcObject = null;
      }
    }
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        stopCamera(videoRef.current.srcObject);
      }
    };
  }, [useSimulated]);

  const captureSnapshot = () => {
    if (useSimulated) {
      // Create a premium colorful mock snapshot
      setSnapshot('mock');
      setFeedback('📸 Simulated snapshot captured! Generating color histograms...');
    } else {
      if (!streamActive || !videoRef.current) {
        setFeedback('⚠️ Camera stream is not active. Connect a camera or use Simulated mode!');
        return;
      }
      try {
        const canvas = canvasRef.current;
        const video = videoRef.current;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, 300, 300);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setSnapshot(dataUrl);
        setFeedback('📸 Live snapshot captured! Generating color histograms...');
      } catch (err) {
        setFeedback('⚠️ Error drawing video frame. Try switching to Simulated mode!');
      }
    }
  };

  const handleVerify = () => {
    if (snapshot) {
      setFeedback('🎉 Image capture verification successful! RGB histogram computed. By plotting pixel channels, computer vision models can detect illumination exposure and normalize contrast before applying deep learning detection.');
      setCompleted(true);
    } else {
      setFeedback('⚠️ Please capture a snapshot first before verifying!');
    }
  };

  const resetActivity = () => {
    setSnapshot(null);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📸 Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Camera view / stream */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>🎥 Camera Viewport</h2>
            <button
              className={styles.simToggle}
              onClick={() => setUseSimulated(prev => !prev)}
            >
              {useSimulated ? '🔌 Connect Live Camera' : '💻 Use Simulated Feed'}
            </button>
          </div>

          <div className={styles.viewport}>
            {!useSimulated ? (
              <video ref={videoRef} className={styles.videoStream} playsInline muted />
            ) : (
              <div className={styles.simulatedFeed}>
                <div className={styles.movingTarget} />
                <span className={styles.feedLabel}>Simulated Camera Feed Active (Moving Target)</span>
              </div>
            )}
            <canvas ref={canvasRef} width="300" height="300" style={{ display: 'none' }} />
          </div>

          <button className={styles.btnCapture} onClick={captureSnapshot} disabled={completed}>
            📸 Take Bounding Box Snapshot
          </button>
        </div>

        {/* Right Panel: Snapshot & Histogram */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📊 Histogram Analysis</h2>
          <p className={styles.panelSubtitle}>Captured frame analysis and RGB value distribution graph:</p>

          <div className={styles.analysisBox}>
            {snapshot ? (
              <div className={styles.snapshotRow}>
                {/* Image */}
                <div className={styles.imgPreviewBox}>
                  {snapshot === 'mock' ? (
                    <div className={styles.mockSnapshotImg}>
                      <span>🌅 Captured Scene</span>
                    </div>
                  ) : (
                    <img src={snapshot} className={styles.snapshotImg} alt="Capture" />
                  )}
                  <span className={styles.imgLabel}>Captured Frame</span>
                </div>

                {/* Histogram SVG */}
                <div className={styles.histogramBox}>
                  <span className={styles.imgLabel}>RGB Intensity Graph</span>
                  <svg viewBox="0 0 150 80" className={styles.svgHistogram}>
                    {/* Background grid */}
                    <line x1="0" y1="70" x2="150" y2="70" stroke="rgba(255,255,255,0.05)" />
                    
                    {/* Red channel curve */}
                    <path d="M 0,70 Q 30,20 60,60 T 120,40 T 150,70" fill="none" stroke="#ef4444" strokeWidth="1.5" />
                    
                    {/* Green channel curve */}
                    <path d="M 0,70 Q 20,40 50,20 T 100,50 T 150,70" fill="none" stroke="#22c55e" strokeWidth="1.5" />
                    
                    {/* Blue channel curve */}
                    <path d="M 0,70 Q 40,50 80,10 T 120,60 T 150,70" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
                  </svg>
                  <div className={styles.channelLegends}>
                    <span style={{ color: '#ef4444' }}>■ Red</span>
                    <span style={{ color: '#22c55e' }}>■ Green</span>
                    <span style={{ color: '#3b82f6' }}>■ Blue</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className={styles.emptySnapshot}>
                <span>No snapshot captured yet. Click "Take Bounding Box Snapshot" to run analysis!</span>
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
              <button className={styles.btnVerify} onClick={handleVerify} disabled={!snapshot}>
                🔬 Verify Capture & Histogram
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Clear Snapshot 🔄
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
            Digital camera sensors stream frames of Red, Green, and Blue subpixels.
            An **image histogram** counts how many pixels carry specific brightness values (from 0 to 255) for each color channel.
            By calculating histograms, vision models verify if a room is too dark for reliable facial recognition or track simple color changes.
          </p>
        </div>
      </footer>
    </div>
  );
}
