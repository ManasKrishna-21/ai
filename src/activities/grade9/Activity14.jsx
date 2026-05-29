import React, { useState, useEffect, useRef } from 'react';
import config from './Activity14.config.json';
import styles from './Activity14.module.css';

export default function Activity14() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [hoverColor, setHoverColor] = useState({ r: 0, g: 0, b: 0, x: 0, y: 0 });
  const [streamActive, setStreamActive] = useState(false);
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

    const render = () => {
      if (streamActive && video && video.readyState === video.HAVE_ENOUGH_DATA) {
        ctx.drawImage(video, 0, 0, 320, 240);
      } else {
        // Draw static colorful calibration slide when webcam is inactive
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(0, 0, 320, 240);
        
        // Draw a simulated bright red block in the center
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(110, 70, 100, 100);
        ctx.fillStyle = '#fff';
        ctx.font = '12px Inter';
        ctx.fillText('🔴 Red Card Target', 115, 125);
      }
      animationId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, [streamActive]);

  const handleMouseMove = (e) => {
    if (completed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * 320);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * 240);

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    try {
      const pixel = ctx.getImageData(x, y, 1, 1).data;
      const r = pixel[0];
      const g = pixel[1];
      const b = pixel[2];

      setHoverColor({ r, g, b, x, y });

      // Verify success condition: strong Red
      if (r > 180 && g < 100 && b < 100) {
        setFeedback(`🎉 Target locked! Hovered color: RGB(${r}, ${g}, ${b}) is a highly saturated red pixel. You mapped the grid matrix successfully!`);
        setCompleted(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSimulateRed = () => {
    // Force completion for test bypass
    setHoverColor({ r: 239, g: 68, b: 68, x: 160, y: 120 });
    setFeedback('🎉 Target locked! Hovered color: RGB(239, 68, 68) is a highly saturated red pixel. You mapped the grid matrix successfully!');
    setCompleted(true);
  };

  const resetActivity = () => {
    setHoverColor({ r: 0, g: 0, b: 0, x: 0, y: 0 });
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
        {/* Left Panel: Camera Canvas */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📹 Live Video Stream</h2>
            <span className={streamActive ? styles.statusLive : styles.statusSim}>
              {streamActive ? '● WEBCAM LIVE' : '● SIMULATION MODE'}
            </span>
          </div>

          <div className={styles.viewportBox}>
            <video ref={videoRef} className={styles.hiddenVideo} autoPlay playsInline muted />
            <canvas
              ref={canvasRef}
              width="320"
              height="240"
              onMouseMove={handleMouseMove}
              className={styles.videoCanvas}
            />
          </div>

          {!streamActive && (
            <button className={styles.simBtn} onClick={handleSimulateRed} disabled={completed}>
              🔴 Click to Simulate Red Hover
            </button>
          )}
        </div>

        {/* Right Panel: Pixel Reader */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📊 Pixel Matrix Inspector</h2>
          <p className={styles.panelSubtitle}>Move cursor over the canvas to read coordinates and color channels:</p>

          <div className={styles.dataCard}>
            <div className={styles.coordRow}>
              <span>Pixel Coordinate:</span>
              <code>X: {hoverColor.x}, Y: {hoverColor.y}</code>
            </div>

            <div className={styles.channelsRow}>
              <div className={styles.channelBar}>
                <span>Red (R):</span>
                <strong>{hoverColor.r}</strong>
                <div className={styles.barOuter}><div className={styles.barRed} style={{ width: `${(hoverColor.r / 255) * 100}%` }} /></div>
              </div>
              <div className={styles.channelBar}>
                <span>Green (G):</span>
                <strong>{hoverColor.g}</strong>
                <div className={styles.barOuter}><div className={styles.barGreen} style={{ width: `${(hoverColor.g / 255) * 100}%` }} /></div>
              </div>
              <div className={styles.channelBar}>
                <span>Blue (B):</span>
                <strong>{hoverColor.b}</strong>
                <div className={styles.barOuter}><div className={styles.barBlue} style={{ width: `${(hoverColor.b / 255) * 100}%` }} /></div>
              </div>
            </div>

            <div className={styles.swatchBox}>
              <span>Color Preview:</span>
              <div
                className={styles.swatch}
                style={{ backgroundColor: `rgb(${hoverColor.r}, ${hoverColor.g}, ${hoverColor.b})` }}
              />
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          {completed && (
            <button className={styles.btnReset} onClick={resetActivity}>
              Reset Viewer 🔄
            </button>
          )}
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Digital images are 2D arrays (matrices) where each cell represents a **Pixel** coordinate.
            Each pixel contains three color channels: **Red, Green, and Blue (RGB)**.
            Varying values from 0 to 255 determines the mix that creates any color, which computer vision libraries analyze pixel-by-pixel.
          </p>
        </div>
      </footer>
    </div>
  );
}
