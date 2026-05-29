import React, { useState } from 'react';
import config from './Activity16.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity16.module.css';

export default function Activity16() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    if (trimmed === '118' || trimmed === '118.22') {
      setFeedback('🎉 Code successfully executed! You computed the target grayscale luminance value: 118. Converting 3-channel RGB to 1-channel Grayscale reduces image size by 66%, boosting computation speeds for OpenCV edge detection algorithms!');
      setCompleted(true);
    } else {
      setFeedback(`❌ Incorrect output. Received: "${trimmed}". Expected: "118". Check your coefficients: 0.299 for red, 0.587 for green, and 0.114 for blue!`);
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setCompleted(false);
    setFeedback('');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🖥️ Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Instructions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎯 Luminance Coding Mission</h2>
          <p className={styles.panelSubtitle}>Complete the Python code to map RGB values to Grayscale:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Compute the luminance using formula: <code>0.299 * r + 0.587 * g + 0.114 * b</code>.</li>
              <li>Wrap the calculation with <code>int()</code> to get a clean integer.</li>
              <li>Print the final grayscale variable value to standard output.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Luminance Formula:</h4>
            <p className={styles.formulaText}>
              Why not just average them? <code>(R+G+B)/3</code> ignores that human eyes are far more sensitive to green wavelengths than blue!
              The ITU-R standard weighted formula corrects this for natural gray gradients.
            </p>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          {completed && (
            <button className={styles.btnReset} onClick={resetActivity}>
              Reset Challenge 🔄
            </button>
          )}
        </div>

        {/* Python Sandbox */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💻 Python Code Sandbox</h2>
          <p className={styles.panelSubtitle}>Write your compression program below:</p>

          <PythonConsole
            initialCode={`r = 180\ng = 100\nb = 50\n\n# Calculate grayscale integer using the formula\n# print the integer result\n`}
            expectedOutputs={["118", "118.22"]}
            onVerify={handleVerify}
            placeholder="# Write your program here..."
          />
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Grayscale Conversion** simplifies color images to luminance intensities.
            Because brightness features hold most shape information, mapping color values to gray channels saves significant computer processing memory without losing structural contours.
          </p>
        </div>
      </footer>
    </div>
  );
}
