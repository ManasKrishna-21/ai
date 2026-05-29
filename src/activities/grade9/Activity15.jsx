import React, { useState, useEffect, useRef } from 'react';
import config from './Activity15.config.json';
import styles from './Activity15.module.css';

export default function Activity15() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streamActive, setStreamActive] = useState(false);
  const [applyMask, setApplyMask] = useState(false);
  const [redThreshold, setRedThreshold] = useState(160);
  const [targetDetected, setTargetDetected] = useState(false);
  const [trackerCoords, setTrackerCoords] = useState({ x: 0, y: 0, r: 0 });
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  // Setup video stream
  useEffect(() => {
    let activeStream = null;
    navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 } })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          activeStream = stream;
          setStreamActive(true);
        }
      })
      .catch(err => {
        console.warn('Webcam not available, using simulation fallback.', err);
        setStreamActive(false);
      });

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Frame processing loop
  useEffect(() => {
    let animationId;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    const processFrames = () => {
      if (streamActive && video && video.readyState === video.HAVE_ENOUGH_DATA) {
        ctx.drawImage(video, 0, 0, 320, 240);
      } else {
        // Draw simulated feed
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 320, 240);

        // draw a simulated red circle bouncing slightly
        const time = Date.now() * 0.003;
        const bounceX = 160 + Math.sin(time) * 40;
        const bounceY = 120 + Math.cos(time) * 20;

        ctx.fillStyle = '#dc2626'; // Red
        ctx.beginPath();
        ctx.arc(bounceX, bounceY, 35, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff';
        ctx.font = '10px monospace';
        ctx.fillText('🔴 Bouncing Red Target', bounceX - 55, bounceY - 45);
      }

      // Analyze image data
      try {
        const frame = ctx.getImageData(0, 0, 320, 240);
        const data = frame.data;
        let sumX = 0;
        let sumY = 0;
        let count = 0;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          // Isolate pixels matching red threshold rule
          const isRed = r > redThreshold && g < 110 && b < 110;

          if (isRed) {
            const pixelIdx = i / 4;
            const px = pixelIdx % 320;
            const py = Math.floor(pixelIdx / 320);
            sumX += px;
            sumY += py;
            count++;
          }

          if (applyMask) {
            // Convert to binary mask view
            const val = isRed ? 255 : 0;
            data[i] = val;     // R
            data[i + 1] = val; // G
            data[i + 2] = val; // B
          }
        }

        if (applyMask) {
          ctx.putImageData(frame, 0, 0);
        }

        // Draw bounding box if target found
        if (count > 80) {
          const avgX = Math.round(sumX / count);
          const avgY = Math.round(sumY / count);
          const radius = Math.round(Math.sqrt(count) * 0.9);

          setTargetDetected(true);
          setTrackerCoords({ x: avgX, y: avgY, r: radius });

          // Draw tracking circle/box on screen
          ctx.strokeStyle = '#22c55e';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(avgX, avgY, radius + 5, 0, Math.PI * 2);
          ctx.stroke();

          // Reticle
          ctx.fillStyle = '#22c55e';
          ctx.beginPath();
          ctx.arc(avgX, avgY, 4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          setTargetDetected(false);
        }
      } catch (err) {
        console.error(err);
      }

      animationId = requestAnimationFrame(processFrames);
    };

    processFrames();
    return () => cancelAnimationFrame(animationId);
  }, [streamActive, applyMask, redThreshold]);

  const handleVerify = () => {
    if (!applyMask) {
      setFeedback('❌ Toggle the Binary Mask filter on to check threshold segmentation.');
      return;
    }

    if (redThreshold >= 130 && redThreshold <= 210) {
      if (targetDetected) {
        setFeedback(`🎉 Color mask initialized! Red target isolated successfully at (${trackerCoords.x}, ${trackerCoords.y}). Tuning the threshold filters out environmental background noise to track only key shapes!`);
        setCompleted(true);
      } else {
        setFeedback('❌ No red target detected in current view. Present a red object in front of the camera or decrease threshold slightly.');
      }
    } else {
      setFeedback('❌ Bad threshold value. Set the Red threshold slider between 130 and 210 to isolate standard red color channels properly!');
    }
  };

  const resetActivity = () => {
    setApplyMask(false);
    setRedThreshold(160);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📸 Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Mask Canvas */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📹 Computer Vision Output</h2>
            <span className={streamActive ? styles.statusLive : styles.statusSim}>
              {streamActive ? '● CAMERA ONLINE' : '● SIMULATION ACTIVE'}
            </span>
          </div>

          <div className={styles.viewportBox}>
            <video ref={videoRef} className={styles.hiddenVideo} autoPlay playsInline muted />
            <canvas ref={canvasRef} width="320" height="240" className={styles.maskCanvas} />
          </div>

          <div className={styles.filterControls}>
            <button
              onClick={() => setApplyMask(!applyMask)}
              className={`${styles.filterBtn} ${applyMask ? styles.filterBtnActive : ''}`}
              disabled={completed}
            >
              🎭 Apply Binary Color Mask: {applyMask ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Right Panel: Calibration */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>⚙️ Color Mask Tuner</h2>
          <p className={styles.panelSubtitle}>Tune the threshold boundary criteria for RGB segregation:</p>

          <div className={styles.sliderBox}>
            <div className={styles.sliderHeader}>
              <span>Red Intensity Filter Cutoff:</span>
              <span><strong>&gt; {redThreshold} R</strong></span>
            </div>
            <input
              type="range"
              min="50"
              max="240"
              value={redThreshold}
              onChange={(e) => setRedThreshold(parseInt(e.target.value))}
              className={styles.slider}
              disabled={completed}
            />
            <div className={styles.sliderLabels}>
              <span>50 (Very Loose)</span>
              <span>130-210 (Target)</span>
              <span>240 (Very Strict)</span>
            </div>
          </div>

          <div className={styles.trackerCard}>
            <h4>🛰️ Tracker Coordinates:</h4>
            <div className={styles.trackerRow}>
              <span>Target Identified:</span>
              <strong style={{ color: targetDetected ? '#10b981' : '#ef4444' }}>
                {targetDetected ? '🟢 YES' : '🔴 NO'}
              </strong>
            </div>
            {targetDetected && (
              <div className={styles.trackerRow}>
                <span>Center Position:</span>
                <code>X: {trackerCoords.x}, Y: {trackerCoords.y} (Radius: {trackerCoords.r})</code>
              </div>
            )}
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Verify HSV Color Mask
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
            **Color Masking** turns full-color pixels into binary (black-and-white) matrices using conditional parameters.
            By isolating pixels where red channels spike above thresholds while green/blue remain low, systems compute centroids to locate and track physical markers.
          </p>
        </div>
      </footer>
    </div>
  );
}
