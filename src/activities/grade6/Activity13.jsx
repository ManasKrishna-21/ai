import React, { useState } from 'react';
import config from './Activity13.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity13.module.css';

export default function Activity13() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    if (trimmed === 'C') {
      setFeedback('🎉 Correct! Your code evaluated the score sequence and outputted letter grade "C" successfully.');
      setCompleted(true);
    } else {
      setFeedback(`❌ Incorrect. Output was "${trimmed}". Make sure you implement checking boundaries: A (>=90), B (>=80), C (>=70) and output exactly "C" for score = 75.`);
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
          <p className={styles.panelSubtitle}>Create a multi-tiered letter grade classification system:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>You are given a score variable: <code>score = 75</code>.</li>
              <li>Write a chain of <code>if</code>, <code>elif</code>, and <code>else</code> statements:</li>
              <ul>
                <li>If score is <code>&gt;= 90</code>: print <code>"A"</code></li>
                <li>Else if score is <code>&gt;= 80</code>: print <code>"B"</code></li>
                <li>Else if score is <code>&gt;= 70</code>: print <code>"C"</code></li>
                <li>Otherwise: print <code>"F"</code></li>
              </ul>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>⚠️ Precedence Check:</h4>
            <p>
              In Python, conditional statements run from top to bottom.
              The first condition that evaluates to True runs its block, and the rest of the chain is skipped!
              Always structure chains starting with your highest bounds (90, then 80, then 70).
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
          <p className={styles.panelSubtitle}>Write your nested grading chain below.</p>

          <PythonConsole
            initialCode={`score = 75\n# Write your if/elif/else chain below\n`}
            expectedOutputs={['C']}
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
            In Python, the <code>elif</code> keyword is short for "else if".
            It allows you to chain multiple conditions together.
            Nested conditions occur when an `if` block is placed inside another `if` block, enabling multi-layered logic structures!
          </p>
        </div>
      </footer>
    </div>
  );
}
