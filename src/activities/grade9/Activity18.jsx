import React, { useState } from 'react';
import config from './Activity18.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity18.module.css';

export default function Activity18() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    if (trimmed === '(100, 100)' || trimmed === '100, 100') {
      setFeedback('🎉 Code successfully executed! You computed the target object center: (100, 100). In computer vision, finding bounding box centroids lets automation tracks target movements across frames!');
      setCompleted(true);
    } else {
      setFeedback(`❌ Incorrect output. Received: "${trimmed}". Expected: "(100, 100)". Calculate cx and cy as midpoints: (x1 + x2)/2, and print the tuple!`);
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
          <h2 className={styles.panelTitle}>🎯 Centroid Calculation Mission</h2>
          <p className={styles.panelSubtitle}>Calculate the center point of the bounding box coordinates:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Top-Left: <code>x1=50, y1=50</code>.</li>
              <li>Bottom-Right: <code>x2=150, y2=150</code>.</li>
              <li>Find the midpoints: <code>cx = int((x1 + x2) / 2)</code>.</li>
              <li>Print the result as a tuple: <code>print((cx, cy))</code>.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Why calculate centroids?</h4>
            <p className={styles.ruleText}>
              OpenCV draws rectangles by specifying corners. But tracking models (like Kalman filters) track a single coordinate representing the target center.
              Computing midpoints converts boundary box grids into simple vector trajectories!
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
          <p className={styles.panelSubtitle}>Write your geometric parser script below:</p>

          <PythonConsole
            initialCode={`x1, y1 = 50, 50\nx2, y2 = 150, 150\n\n# 1. Calculate cx and cy\n# 2. Print center coordinate as tuple (cx, cy)\n`}
            expectedOutputs={["(100, 100)", "100, 100"]}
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
            **Coordinate Plotting** maps math calculations onto 2D image grids.
            Finding bounding box centroids allows computer vision programs to draw tracking paths, measure speed vectors, and actuate cameras to center moving targets automatically.
          </p>
        </div>
      </footer>
    </div>
  );
}
