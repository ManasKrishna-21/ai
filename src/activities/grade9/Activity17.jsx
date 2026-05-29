import React, { useState, useEffect, useRef } from 'react';
import config from './Activity17.config.json';
import styles from './Activity17.module.css';

export default function Activity17() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streamActive, setStreamActive] = useState(false);
  const [filterMode, setFilterMode] = useState('normal'); // normal, blur, edge, sharpen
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

    const processFilters = () => {
      // 1. Draw frame
      if (streamActive && video && video.readyState === video.HAVE_ENOUGH_DATA) {
        ctx.drawImage(video, 0, 0, 320, 240);
      } else {
        // Draw static colorful calibration slide
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 320, 240);

        // draw multiple boxes to create strong edges
        ctx.fillStyle = '#f59e0b'; // amber
        ctx.fillRect(40, 40, 100, 60);

        ctx.fillStyle = '#10b981'; // emerald
        ctx.beginPath();
        ctx.arc(220, 150, 45, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff';
        ctx.font = '11px sans-serif';
        ctx.fillText('📡 Calibration Shapes', 100, 20);
      }

      // 2. Apply convolution approximations
      try {
        const frame = ctx.getImageData(0, 0, 320, 240);
        const data = frame.data;
        const copy = new Uint8ClampedArray(data);

        if (filterMode === 'edge') {
          // Simple vertical & horizontal difference gradient (edge detection)
          for (let y = 1; y < 239; y++) {
            for (let x = 1; x < 319; x++) {
              const i = (y * 320 + x) * 4;
              // Difference between neighboring pixels
              const rightVal = ((y * 320 + (x + 1)) * 4);
              const downVal = (((y + 1) * 320 + x) * 4);

              // Red channel difference
              const diffX = Math.abs(copy[i] - copy[rightVal]);
              const diffY = Math.abs(copy[i] - copy[downVal]);
              let edge = diffX + diffY;

              // Boost edges
              edge = edge * 2.5;
              if (edge > 255) edge = 255;
              if (edge < 30) edge = 0; // threshold noise

              // Draw neon green edges
              data[i] = 0;          // R
              data[i + 1] = edge;   // G
              data[i + 2] = 0;      // B
            }
          }
          ctx.putImageData(frame, 0, 0);
        } else if (filterMode === 'blur') {
          // Fast box blur (average horizontal neighbors)
          for (let y = 1; y < 239; y++) {
            for (let x = 2; x < 318; x++) {
              const i = (y * 320 + x) * 4;
              data[i] = (copy[i - 8] + copy[i - 4] + copy[i] + copy[i + 4] + copy[i + 8]) / 5;
              data[i + 1] = (copy[i - 7] + copy[i - 3] + copy[i + 1] + copy[i + 5] + copy[i + 9]) / 5;
              data[i + 2] = (copy[i - 6] + copy[i - 2] + copy[i + 2] + copy[i + 6] + copy[i + 10]) / 5;
            }
          }
          ctx.putImageData(frame, 0, 0);
        } else if (filterMode === 'sharpen') {
          // High-pass filter boost (Sharpen)
          for (let y = 1; y < 239; y++) {
            for (let x = 1; x < 319; x++) {
              const i = (y * 320 + x) * 4;
              const up = ((y - 1) * 320 + x) * 4;
              const down = ((y + 1) * 320 + x) * 4;
              const left = (y * 320 + (x - 1)) * 4;
              const right = (y * 320 + (x + 1)) * 4;

              // Kernel: [0,-1,0; -1,5,-1; 0,-1,0]
              for (let c = 0; c < 3; c++) {
                let val = 5 * copy[i + c] - copy[up + c] - copy[down + c] - copy[left + c] - copy[right + c];
                if (val < 0) val = 0;
                if (val > 255) val = 255;
                data[i + c] = val;
              }
            }
          }
          ctx.putImageData(frame, 0, 0);
        }
      } catch (err) {
        console.error(err);
      }

      animationId = requestAnimationFrame(processFilters);
    };

    processFilters();
    return () => cancelAnimationFrame(animationId);
  }, [streamActive, filterMode]);

  const handleVerify = () => {
    if (filterMode === 'edge') {
      setFeedback('🎉 Spatial filter compilation verified! The Edge detection mode computes spatial gradients to outline the contours of physical subjects. This edge map simplifies complex features for pattern classifiers!');
      setCompleted(true);
    } else {
      setFeedback('❌ Choose the Sobel Edge Detect option from the filter configuration tabs to inspect boundaries.');
    }
  };

  const resetActivity = () => {
    setFilterMode('normal');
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
        {/* Left Panel: Canvas with toggle filters */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📹 Live Filter Viewport</h2>
            <span className={streamActive ? styles.statusLive : styles.statusSim}>
              {streamActive ? '● CAMERA LINKED' : '● SIMULATOR ACTIVE'}
            </span>
          </div>

          <div className={styles.viewportBox}>
            <video ref={videoRef} className={styles.hiddenVideo} autoPlay playsInline muted />
            <canvas ref={canvasRef} width="320" height="240" className={styles.filterCanvas} />
          </div>

          <div className={styles.filterTabs}>
            <button
              onClick={() => setFilterMode('normal')}
              className={`${styles.tabBtn} ${filterMode === 'normal' ? styles.tabBtnActive : ''}`}
              disabled={completed}
            >
              🌈 Normal
            </button>
            <button
              onClick={() => setFilterMode('blur')}
              className={`${styles.tabBtn} ${filterMode === 'blur' ? styles.tabBtnActive : ''}`}
              disabled={completed}
            >
              🌫️ Box Blur
            </button>
            <button
              onClick={() => setFilterMode('sharpen')}
              className={`${styles.tabBtn} ${filterMode === 'sharpen' ? styles.tabBtnActive : ''}`}
              disabled={completed}
            >
              🎯 Sharpen
            </button>
            <button
              onClick={() => setFilterMode('edge')}
              className={`${styles.tabBtn} ${filterMode === 'edge' ? styles.tabBtnActiveEdge : ''}`}
              disabled={completed}
            >
              🟢 Sobel Edge
            </button>
          </div>
        </div>

        {/* Right Panel: Calibration */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>⚙️ Convolution Diagnostics</h2>
          <p className={styles.panelSubtitle}>Understand how mathematical kernels shift pixel weights:</p>

          <div className={styles.kernelDetails}>
            {filterMode === 'normal' && (
              <div className={styles.detailBox}>
                <h4>Identity Kernel</h4>
                <p>Passes color coordinates 1-to-1 without modifications.</p>
              </div>
            )}
            {filterMode === 'blur' && (
              <div className={styles.detailBox}>
                <h4>Box Blur Neighborhood</h4>
                <p>Averages the colors of adjacent cells to eliminate high-frequency details and smooth noise.</p>
              </div>
            )}
            {filterMode === 'sharpen' && (
              <div className={styles.detailBox}>
                <h4>High-Pass Sharpen</h4>
                <p>Subtracts neighbor colors to enhance local edge contrast and clarify contours.</p>
              </div>
            )}
            {filterMode === 'edge' && (
              <div className={styles.detailBox}>
                <h4>Sobel Difference Matrix</h4>
                <p>Computes absolute difference gradients between adjacent pixel matrices. Constant color regions result in black (0 difference), while shape boundary transitions output high numbers.</p>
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
                🔬 Upload Spatial Kernel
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
            **Convolution Kernels** are small matrix operators (like 3x3 grids) that slide across an image.
            By calculating a new pixel color as a weighted sum of its neighbors, software applies blurs, sharpens outlines, or performs edge extraction in real-time camera streams.
          </p>
        </div>
      </footer>
    </div>
  );
}
