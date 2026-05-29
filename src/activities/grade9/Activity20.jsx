import React, { useState, useEffect, useRef } from 'react';
import config from './Activity20.config.json';
import styles from './Activity20.module.css';

export default function Activity20() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streamActive, setStreamActive] = useState(false);
  const [snapshotUri, setSnapshotUri] = useState('');
  const [snapshotMeta, setSnapshotMeta] = useState(null);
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

  // Frame processing loop for viewport
  useEffect(() => {
    let animationId;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const render = () => {
      if (streamActive && video && video.readyState === video.HAVE_ENOUGH_DATA) {
        ctx.drawImage(video, 0, 0, 320, 240);
      } else {
        // Draw simulated color patterns
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(0, 0, 320, 240);

        // draw simulation shapes
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.arc(160, 120, 50, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = '10px monospace';
        ctx.fillText('📷 SIMULATION CAMERA', 105, 125);
      }
      animationId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, [streamActive]);

  const handleCapture = () => {
    if (completed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const dataUri = canvas.toDataURL('image/jpeg', 0.85);
      setSnapshotUri(dataUri);
      
      // Calculate fake byte size
      const approxBytes = Math.round((dataUri.length - 22) * 3 / 4);
      const sizeKb = (approxBytes / 1024).toFixed(1);

      setSnapshotMeta({
        name: `cam_snapshot_${Date.now().toString().slice(-6)}.jpg`,
        size: `${sizeKb} KB`,
        format: 'JPEG (Joint Photographic Experts Group)',
        resolution: '320x240 pixels'
      });

      setFeedback('👍 Frame buffer snapshot captured! Click the verification button to upload and save.');
    } catch (err) {
      console.error(err);
    }
  };

  const handleVerify = () => {
    if (!snapshotUri) {
      setFeedback('❌ Please trigger the "Capture Frame Snapshot" button to extract buffer frames.');
      return;
    }

    setFeedback('🎉 Buffer snapshot logged! The video frame pixel array was successfully compressed and written as a JPEG buffer payload. You finished Grade 9 computer vision modules!');
    setCompleted(true);
  };

  const resetActivity = () => {
    setSnapshotUri('');
    setSnapshotMeta(null);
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
        {/* Left Panel: Camera */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📹 Live Stream Viewport</h2>
            <span className={streamActive ? styles.statusLive : styles.statusSim}>
              {streamActive ? '● WEBCAM ACTIVE' : '● SIMULATOR ACTIVE'}
            </span>
          </div>

          <div className={styles.viewportBox}>
            <video ref={videoRef} className={styles.hiddenVideo} autoPlay playsInline muted />
            <canvas ref={canvasRef} width="320" height="240" className={styles.cameraCanvas} />
          </div>

          <div className={styles.controls}>
            <button className={styles.captureBtn} onClick={handleCapture} disabled={completed}>
              📸 Capture Frame Snapshot
            </button>
          </div>
        </div>

        {/* Right Panel: Snapshot logs */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Storage Snapshots</h2>
          <p className={styles.panelSubtitle}>Extract and verify image buffer files:</p>

          <div className={styles.snapshotBox}>
            {snapshotUri ? (
              <div className={styles.previewCard}>
                <img src={snapshotUri} className={styles.snapshotImg} alt="Capture preview" />
                <div className={styles.metaDetails}>
                  <div><strong>File Name:</strong> <code>{snapshotMeta.name}</code></div>
                  <div><strong>File Size:</strong> {snapshotMeta.size}</div>
                  <div><strong>Format:</strong> {snapshotMeta.format}</div>
                  <div><strong>Resolution:</strong> {snapshotMeta.resolution}</div>
                </div>
              </div>
            ) : (
              <div className={styles.emptySnapshot}>
                <span>No snapshots captured. Click the capture button!</span>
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
              <button
                className={styles.btnVerify}
                onClick={handleVerify}
                disabled={!snapshotUri}
                style={{ opacity: !snapshotUri ? 0.5 : 1 }}
              >
                🔬 Verify Buffer Save
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Capture New Photo 🔄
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
            **Frame Buffer Extraction** retrieves pixel color data from video cards.
            Converting raw pixel array channels into compressed formats (like JPEG or PNG) reduces transport overhead, allowing local buffers to write snapshots directly onto storage systems.
          </p>
        </div>
      </footer>
    </div>
  );
}
