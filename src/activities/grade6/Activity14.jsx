import React, { useState } from 'react';
import config from './Activity14.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity14.module.css';

export default function Activity14() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    if (trimmed === 'Can Ride') {
      setFeedback('🎉 Correct! Both conditions evaluated to True, and your program outputted "Can Ride" using logical "and" operator!');
      setCompleted(true);
    } else {
      setFeedback(`❌ Incorrect. Output was "${trimmed}". Make sure you verify age >= 10 AND height >= 130 using "and", printing "Can Ride" when satisfied.`);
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
          <p className={styles.panelSubtitle}>Create a roller-coaster boarding eligibility validator:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>You are given variables: <code>age = 12</code> and <code>height = 135</code>.</li>
              <li>Write an <code>if</code> check to evaluate if:</li>
              <ul>
                <li><code>age</code> is greater than or equal to <code>10</code></li>
                <li><strong>AND</strong></li>
                <li><code>height</code> is greater than or equal to <code>130</code></li>
              </ul>
              <li>Print <code>"Can Ride"</code> if both are true.</li>
              <li>Otherwise, print <code>"Cannot Ride"</code>.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Logic Operators Cheat Sheet:</h4>
            <ul>
              <li><code>and</code>: Evaluates to True only if **both** sides are True.</li>
              <li><code>or</code>: Evaluates to True if **at least one** side is True.</li>
              <li><code>not</code>: Inverts the boolean (e.g. <code>not True</code> is False).</li>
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
          <p className={styles.panelSubtitle}>Write your logical conditional checks below.</p>

          <PythonConsole
            initialCode={`age = 12\nheight = 135\n# Write your condition check below using "and"\n`}
            expectedOutputs={['Can Ride']}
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
            **Logical Operators** allow programmers to combine multiple conditions into a single statement.
            The three operator structures in Python are <code>and</code>, <code>or</code>, and <code>not</code>.
            Using these logical connectors prevents deep, hard-to-read nesting of conditional blocks!
          </p>
        </div>
      </footer>
    </div>
  );
}
