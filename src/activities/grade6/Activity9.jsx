import React, { useState } from 'react';
import config from './Activity9.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity9.module.css';

export default function Activity9() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    // Expected outputs: "50" and "30" printed.
    const outputLines = stdout.trim().split('\n').map(l => l.trim());
    const has50 = outputLines.includes('50');
    const has30 = outputLines.includes('30');

    if (isCorrect && has50 && has30) {
      setFeedback('🎉 Correct! You calculated an Area of 50 and a Perimeter of 30 using variables and mathematical operators!');
      setCompleted(true);
    } else {
      setFeedback('❌ Almost! Make sure you set width = 10, height = 5, calculate area and perimeter, and print both values (50 and 30).');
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
        <div className={styles.badge}>🖥️ Grade 6 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Instructions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎯 Your Mission</h2>
          <p className={styles.panelSubtitle}>Compute the geometric bounds of a rectangle using Python math operations:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Set <code>width = 10</code> and <code>height = 5</code>.</li>
              <li>Compute the area: <code>width * height</code>.</li>
              <li>Compute the perimeter: <code>2 * (width + height)</code>.</li>
              <li>Print both variables to the console!</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Precedence Cheat Sheet:</h4>
            <ul>
              <li><code>*</code> is multiplication</li>
              <li><code>+</code> is addition</li>
              <li>Use parenthesis <code>( )</code> to control order of operations! <code>2 * width + height</code> does not equal <code>2 * (width + height)</code>!</li>
            </ul>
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
          <p className={styles.panelSubtitle}>Write your math expressions below.</p>

          <PythonConsole
            initialCode={`# Set dimensions\nwidth = 10\nheight = 5\n\n# Calculate area and perimeter\n\n# Print area and perimeter\n`}
            expectedOutputs={['50', '30']}
            onVerify={handleVerify}
            placeholder="# Write your area and perimeter calculation..."
          />
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Python supports standard mathematical symbols: addition (<code>+</code>), subtraction (<code>-</code>), multiplication (<code>*</code>), division (<code>/</code>).
            It also supports floor division (<code>//</code>) which discards decimals, and modulus (<code>%</code>) which computes the division remainder.
            Standard precedence rules (PEMDAS) dictate that multiplication/division resolve before addition/subtraction, unless parenthesis override them.
          </p>
        </div>
      </footer>
    </div>
  );
}
