import React, { useState, useEffect, useRef } from 'react';
import config from './Activity8.config.json';
import styles from './Activity8.module.css';

export default function Activity8() {
  const canvasRef = useRef(null);
  const [noiseLevel, setNoiseLevel] = useState(100);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  // Render generator canvas based on noise slider
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // Clear background
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);

    // Get image data
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    // Draw structured target face onto offline scratch buffer
    const targetCanvas = document.createElement('canvas');
    targetCanvas.width = w;
    targetCanvas.height = h;
    const tCtx = targetCanvas.getContext('2d');
    tCtx.fillStyle = '#0f172a';
    tCtx.fillRect(0, 0, w, h);

    // Draw glowing neural smiley face
    tCtx.strokeStyle = '#3b82f6';
    tCtx.lineWidth = 6;
    tCtx.beginPath();
    tCtx.arc(100, 100, 60, 0, Math.PI * 2);
    tCtx.stroke();

    // Eyes
    tCtx.fillStyle = '#10b981';
    tCtx.beginPath();
    tCtx.arc(80, 85, 8, 0, Math.PI * 2);
    tCtx.arc(120, 85, 8, 0, Math.PI * 2);
    tCtx.fill();

    // Smile
    tCtx.strokeStyle = '#fbbf24';
    tCtx.lineWidth = 5;
    tCtx.beginPath();
    tCtx.arc(100, 110, 25, 0, Math.PI);
    tCtx.stroke();

    const targetData = tCtx.getImageData(0, 0, w, h).data;

    // Blend noise with target
    const noiseRatio = noiseLevel / 100;
    for (let i = 0; i < data.length; i += 4) {
      if (Math.random() < noiseRatio) {
        // Pure TV static noise
        const val = Math.random() * 255;
        data[i] = val;     // R
        data[i+1] = val;   // G
        data[i+2] = val;   // B
      } else {
        // Blend target
        data[i] = targetData[i];
        data[i+1] = targetData[i+1];
        data[i+2] = targetData[i+2];
      }
      data[i+3] = 255; // Alpha
    }

    ctx.putImageData(imgData, 0, 0);
  }, [noiseLevel]);

  const handleVerify = () => {
    if (noiseLevel <= 5) {
      setFeedback('🎉 Image synthesized successfully! The generator reduced background pixel noise, molding high-entropy vectors into a clear target face. The discriminator classified it as 99% real!');
      setCompleted(true);
    } else {
      setFeedback('❌ Noise level too high. Slide the noise level down to 5% or less to help the generator construct a recognizable pattern.');
    }
  };

  const resetActivity = () => {
    setNoiseLevel(100);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🎨 Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Generator Canvas */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📹 Synthesizer Output Viewport</h2>
          <p className={styles.panelSubtitle}>Watch latent noise vectors structure into images:</p>

          <div className={styles.canvasContainer}>
            <canvas ref={canvasRef} width="200" height="200" className={styles.previewCanvas} />
          </div>

          <div className={styles.sliderControl}>
            <div className={styles.sliderHeader}>
              <span>Entropy Noise Level: <strong>{noiseLevel}%</strong></span>
              <span>Discriminator Confidence: <strong style={{ color: '#10b981' }}>{100 - noiseLevel}%</strong></span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={noiseLevel}
              onChange={(e) => setNoiseLevel(parseInt(e.target.value))}
              className={styles.slider}
              disabled={completed}
            />
          </div>
        </div>

        {/* Right Panel: Verification and GAN facts */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧐 GAN Auditor Diagnostics</h2>
          <p className={styles.panelSubtitle}>Evaluate generated authenticity metrics:</p>

          <div className={styles.diagnosticsBox}>
            <div className={styles.diagRow}>
              <span>Status:</span>
              <strong style={{ color: noiseLevel <= 5 ? '#10b981' : '#f59e0b' }}>
                {noiseLevel <= 5 ? '🟢 Pattern Synthesis Complete' : '🟡 Noise Filtering Active'}
              </strong>
            </div>

            <div className={styles.meterContainer}>
              <span className={styles.meterLabel}>Realism Rating</span>
              <div className={styles.meter}>
                <div
                  className={styles.progress}
                  style={{
                    width: `${100 - noiseLevel}%`,
                    backgroundColor: (100 - noiseLevel) > 90 ? '#10b981' : '#3b82f6'
                  }}
                />
              </div>
            </div>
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
                disabled={noiseLevel > 5}
                style={{ opacity: noiseLevel > 5 ? 0.5 : 1 }}
              >
                🔬 Verify Synthesized Image
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Generate New Shape 🔄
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
            **Latent Noise Synthesis** is how AI models construct images.
            Generators start with raw white noise (unstructured vectors) and iteratively filter parameters using gradient feedback from the discriminator until structured textures (faces, cats, or text) are fully formed.
          </p>
        </div>
      </footer>
    </div>
  );
}
