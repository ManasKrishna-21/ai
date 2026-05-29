import React, { useState, useEffect, useRef } from 'react';
import config from './Activity19.config.json';
import styles from './Activity19.module.css';

export default function Activity19() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streamActive, setStreamActive] = useState(false);
  const [frameSubtract, setFrameSubtract] = useState(false);
  const [motionIntensity, setMotionIntensity] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const prevFrameRef = useRef(null);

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

    const processMotion = () => {
      // 1. Draw frame
      if (streamActive && video && video.readyState === video.HAVE_ENOUGH_DATA) {
        ctx.drawImage(video, 0, 0, 320, 240);
      } else {
        // Draw simulated background
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 320, 240);

        // draw bouncing simulated block to generate movement deltas
        const time = Date.now() * 0.003;
        const bx = 160 + Math.cos(time) * 60;
        const by = 120 + Math.sin(time * 2) * 20;

        ctx.fillStyle = '#6366f1'; // Indigo
        ctx.fillRect(bx - 20, by - 20, 40, 40);

        ctx.fillStyle = '#fff';
        ctx.font = '10px sans-serif';
        ctx.fillText('⚡ Bouncing Motion Object', bx - 60, by - 25);
      }

      // 2. Compute motion subtraction
      try {
        const frame = ctx.getImageData(0, 0, 320, 240);
        const data = frame.data;
        
        let deltaCount = 0;

        if (prevFrameRef.current) {
          const prev = prevFrameRef.current;

          for (let i = 0; i < data.length; i += 4) {
            const rDiff = Math.abs(data[i] - prev[i]);
            const gDiff = Math.abs(data[i + 1] - prev[i + 1]);
            const bDiff = Math.abs(data[i + 2] - prev[i + 2]);
            const meanDiff = (rDiff + gDiff + bDiff) / 3;

            // Pixel threshold filter
            const isMoving = meanDiff > 35;

            if (isMoving) {
              deltaCount++;
            }

            if (frameSubtract) {
              // Highlight moving pixels in electric blue, others black
              const val = isMoving ? 255 : 0;
              data[i] = 0;           // R
              data[i + 1] = val * 0.7; // G
              data[i + 2] = val;     // B (electric blue)
            }
          }

          if (frameSubtract) {
            ctx.putImageData(frame, 0, 0);
          }
        }

        // Store current frame copy for next comparison iteration
        prevFrameRef.current = new Uint8ClampedArray(data);

        // Calculate moving pixel percentage
        const totalPixels = 320 * 240;
        const pct = (deltaCount / totalPixels) * 100;
        setMotionIntensity(parseFloat(pct.toFixed(2)));

      } catch (err) {
        console.error(err);
      }

      animationId = requestAnimationFrame(processMotion);
    };

    processMotion();
    return () => cancelAnimationFrame(animationId);
  }, [streamActive, frameSubtract]);

  const handleVerify = () => {
    if (!frameSubtract) {
      setFeedback('❌ Turn on the Frame Subtraction filter first!');
      return;
    }

    if (motionIntensity > 1.5) {
      setFeedback(`🎉 Motion isolated! Frame subtraction metrics show active pixel delta shifts: ${motionIntensity}% change. Comparing adjacent frames is the standard process for automated CCTV alarms!`);
      setCompleted(true);
    } else {
      setFeedback('❌ Move your hands or target shape to trigger active pixel changes above the threshold!');
    }
  };

  const resetActivity = () => {
    setFrameSubtract(false);
    setMotionIntensity(0);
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
        {/* Left Panel: Camera View */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📹 Motion Differential Canvas</h2>
            <span className={streamActive ? styles.statusLive : styles.statusSim}>
              {streamActive ? '● WEBCAM LIVE' : '● SIMULATING TARGET'}
            </span>
          </div>

          <div className={styles.viewportBox}>
            <video ref={videoRef} className={styles.hiddenVideo} autoPlay playsInline muted />
            <canvas ref={canvasRef} width="320" height="240" className={styles.motionCanvas} />
          </div>

          <div className={styles.controls}>
            <button
              onClick={() => setFrameSubtract(!frameSubtract)}
              className={`${styles.subtractBtn} ${frameSubtract ? styles.subtractBtnActive : ''}`}
              disabled={completed}
            >
              🔄 Frame Subtraction: {frameSubtract ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Right Panel: Analytics */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📊 Motion Differential Diagnostics</h2>
          <p className={styles.panelSubtitle}>Monitor active difference levels (delta metrics):</p>

          <div className={styles.metricCard}>
            <div className={styles.metricRow}>
              <span>Active Pixel Change:</span>
              <strong>{motionIntensity}%</strong>
            </div>
            <div className={styles.intensityBar}>
              <div
                className={styles.intensityProgress}
                style={{ width: `${Math.min(100, (motionIntensity / 10) * 100)}%` }}
              />
            </div>
          </div>

          <div className={styles.explanation}>
            <p>
              By subtracting previous frame array values from the current frame array:
              <br />
              <code>delta = |Frame(t) - Frame(t-1)|</code>
              <br />
              Static backgrounds yield 0 difference (black).
              Moving items yield high values, highlighting motion contours.
            </p>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Verify Motion Tracker
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Tracker 🔄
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
            **Frame Subtraction** calculates the absolute difference between color channels of consecutive video frames.
            Filtering out static regions allows computer vision modules to trigger recordings, trace motion paths, and count traffic volumes effectively.
          </p>
        </div>
      </footer>
    </div>
  );
}
