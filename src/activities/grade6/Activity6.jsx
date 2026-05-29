import React, { useState } from 'react';
import config from './Activity6.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity6.module.css';

export default function Activity6() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    if (isCorrect) {
      setFeedback('🎉 Awesome job! You printed both messages correctly and successfully compiled your first Python program!');
      setCompleted(true);
    } else {
      setFeedback('❌ Almost! Make sure your program prints "Hello, Python!" on line 1 and "Coding is fun!" on line 2.');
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
          <p className={styles.panelSubtitle}>Write a program that outputs two specific lines of text to the console screen:</p>
          
          <div className={styles.missionCard}>
            <ol>
              <li>Line 1 should output: <code>Hello, Python!</code></li>
              <li>Line 2 should output: <code>Coding is fun!</code></li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>⚠️ Key Rules:</h4>
            <ul>
              <li>Use the <code>print()</code> function.</li>
              <li>Make sure text strings are enclosed in quotes (<code>'</code> or <code>"</code>).</li>
              <li>Spelling and punctuation must match exactly!</li>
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
          <p className={styles.panelSubtitle}>Modify the template and click 'Run Code' to execute.</p>
          
          <PythonConsole
            initialCode={`print("Hello, Python!")\n# Write your second print statement below\n`}
            expectedOutputs={['Hello, Python!', 'Coding is fun!']}
            onVerify={handleVerify}
            placeholder="# Write your print statements here"
          />
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            The <code>print()</code> function is a built-in Python command that displays text or numeric outputs on the console screen.
            Arguments inside the parentheses are passed to the function.
            When you pass text parameters, they are called **Strings** and must be wrapped in quotes so Python knows it is literal text and not code commands!
          </p>
        </div>
      </footer>
    </div>
  );
}
