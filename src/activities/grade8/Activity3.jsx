import React, { useState } from 'react';
import config from './Activity3.config.json';
import styles from './Activity3.module.css';

const INPUT_PIXELS = [0, 0, 0, 1, 1, 1, 0, 0]; // 0 = Black, 1 = White

export default function Activity3() {
  const [val1, setVal1] = useState(''); // Target: 1 (Index 2 center)
  const [val2, setVal2] = useState(''); // Target: 0 (Index 4 center)
  const [val3, setVal3] = useState(''); // Target: -1 (Index 5 center)
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const checkConvolution = () => {
    const ans1 = parseInt(val1);
    const ans2 = parseInt(val2);
    const ans3 = parseInt(val3);

    if (ans1 === 1 && ans2 === 0 && ans3 === -1) {
      setFeedback('🎉 Absolutely correct! The output scores are [1, 0, -1]. Positive/Negative scores highlight sharp gradients (edges), while 0 represents flat solid regions. You just performed image convolution!');
      setCompleted(true);
    } else {
      setFeedback('❌ Calculations incorrect. Remember: output = (Right Pixel * 1) + (Left Pixel * -1) or simply Right - Left!');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setVal1('');
    setVal2('');
    setVal3('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>👁️ Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Interactive Array Convoluter */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎞️ 1D Image Pixel Array</h2>
          <p className={styles.panelSubtitle}>Here is our source pixel line. Notice the edge transition in the middle:</p>

          <div className={styles.pixelRow}>
            {INPUT_PIXELS.map((val, idx) => (
              <div key={idx} className={`${styles.pixelBox} ${val === 1 ? styles.pixelWhite : styles.pixelBlack}`}>
                <span className={styles.pixelVal}>{val}</span>
                <span className={styles.pixelIdx}>Idx {idx}</span>
              </div>
            ))}
          </div>

          <div className={styles.kernelCard}>
            <div className={styles.kernelHeader}>🛡️ Edge Detection Kernel: <code>[-1, 0, 1]</code></div>
            <p className={styles.panelSubtitle}>
              Sliding this kernel calculates: <strong>(Right Pixel × 1) + (Left Pixel × -1)</strong>
            </p>
          </div>
        </div>

        {/* Right: Calculations Console */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧮 Convolution Calculator</h2>
          <p className={styles.panelSubtitle}>Calculate the edge gradient score for each kernel placement:</p>

          <div className={styles.calcGroup}>
            {/* Case 1 */}
            <div className={styles.calcRow}>
              <div className={styles.calcDesc}>
                <span>1. Kernel Centered at <strong>Index 2</strong>:</span>
                <code className={styles.formulaCode}>Right (Idx 3: 1) - Left (Idx 1: 0)</code>
              </div>
              <input
                type="number"
                value={val1}
                onChange={(e) => setVal1(e.target.value)}
                placeholder="Score?"
                className={styles.calcInput}
                disabled={completed}
              />
            </div>

            {/* Case 2 */}
            <div className={styles.calcRow}>
              <div className={styles.calcDesc}>
                <span>2. Kernel Centered at <strong>Index 4</strong>:</span>
                <code className={styles.formulaCode}>Right (Idx 5: 1) - Left (Idx 3: 1)</code>
              </div>
              <input
                type="number"
                value={val2}
                onChange={(e) => setVal2(e.target.value)}
                placeholder="Score?"
                className={styles.calcInput}
                disabled={completed}
              />
            </div>

            {/* Case 3 */}
            <div className={styles.calcRow}>
              <div className={styles.calcDesc}>
                <span>3. Kernel Centered at <strong>Index 5</strong>:</span>
                <code className={styles.formulaCode}>Right (Idx 6: 0) - Left (Idx 4: 1)</code>
              </div>
              <input
                type="number"
                value={val3}
                onChange={(e) => setVal3(e.target.value)}
                placeholder="Score?"
                className={styles.calcInput}
                disabled={completed}
              />
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={checkConvolution}>
                🔬 Slide & Apply Filter
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Calculations 🔄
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
            **Convolutional Filters** slide a tiny matrix (kernel) over pixels to compute local gradients.
            A vertical Sobel filter highlights transitions between light and dark:
            - **Positive edge (+1)**: Transition from dark to light.
            - **Flat region (0)**: Continuous solid color.
            - **Negative edge (-1)**: Transition from light to dark.
            By calculating these gradients, Computer Vision models locate object borders!
          </p>
        </div>
      </footer>
    </div>
  );
}
